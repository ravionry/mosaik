import { resizeImage } from "./core/resize.js";
import { quantizePixels } from "./core/colorQuantization.js";
import { LEGO_COLORS, LEGO_PHOTO_COLORS } from "./core/legoColors.js";
import { drawPixels, drawStuds } from "./core/draw.js";

/* =========================
   STATE
   ========================= */

const state = {
  img: null,
  crop: null,
  isCropping: false,

  imageData: null,
  gridSize: 32,
  grid: null,
  quantized: null,

  mode: "pixel"
};

/* =========================
   DOM
   ========================= */

const canvas = document.getElementById("preview");
const ctx = canvas.getContext("2d");

const fileInput = document.getElementById("imageInput");
const chooseBtn = document.getElementById("chooseBtn");

const applyCrop = document.getElementById("applyCrop");
const recropBtn = document.getElementById("recropBtn");
const replaceBtn = document.getElementById("replaceBtn");

const controlsRow = document.getElementById("controlsRow");
const exportPanel = document.getElementById("exportPanel");

const gridSelect = document.getElementById("gridSize");
const modeButtons = document.querySelectorAll(".segmented button");

const exportPiecesBtn = document.getElementById("exportPieces");
const saveImageBtn = document.getElementById("saveImage");

/* =========================
   CANVAS SETUP
   ========================= */

const SIZE = 356;
const DPR = window.devicePixelRatio || 1;

canvas.width = SIZE * DPR;
canvas.height = SIZE * DPR;
canvas.style.width = `${SIZE}px`;
canvas.style.height = `${SIZE}px`;
ctx.setTransform(DPR, 0, 0, DPR, 0, 0);

/* =========================
   HELPERS
   ========================= */

function clamp(v, min, max) {
  return Math.max(min, Math.min(v, max));
}

function getTransform() {
  const scale = SIZE / Math.max(state.img.width, state.img.height);
  return {
    scale,
    ox: (SIZE - state.img.width * scale) / 2,
    oy: (SIZE - state.img.height * scale) / 2
  };
}

function drawHandle(x, y) {
  ctx.fillStyle = "#fff";
  ctx.strokeStyle = "#0a84ff";
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, y, 6, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();
}

function rebuildGrid() {
  if (!state.imageData) return;

  /* =========================
     STEP 1: resize FIRST
     ========================= */

  const resized = resizeImage(
    {
      width: state.imageData.width,
      height: state.imageData.height,
      data: state.imageData.data
    },
    state.gridSize,
    state.gridSize
  );

  /* =========================
     STEP 2: quantize to PHOTO palette
     (visual accuracy)
     ========================= */

  const photoQuantized = quantizePixels(
    resized.pixels,
    LEGO_PHOTO_COLORS
  );

  /* =========================
     STEP 3: quantize to REAL LEGO colors
     (IDs + buildability)
     ========================= */

  state.quantized = quantizePixels(
    photoQuantized,
    LEGO_COLORS
  );
}

/* =========================
   CROP RENDER
   ========================= */

function renderCrop() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, SIZE, SIZE);

  const { scale, ox, oy } = getTransform();
  const { x, y, size } = state.crop;

  const cx = ox + x * scale;
  const cy = oy + y * scale;
  const cs = size * scale;

  ctx.drawImage(
    state.img,
    ox,
    oy,
    state.img.width * scale,
    state.img.height * scale
  );

  ctx.fillStyle = "rgba(0,0,0,0.55)";
  ctx.fillRect(0, 0, SIZE, SIZE);

  ctx.drawImage(
    state.img,
    x,
    y,
    size,
    size,
    cx,
    cy,
    cs,
    cs
  );

  ctx.strokeStyle = "rgba(255,255,255,0.35)";
  ctx.lineWidth = 1;

  for (let i = 1; i <= 2; i++) {
    const p = cs * (i / 3);

    ctx.beginPath();
    ctx.moveTo(cx + p, cy);
    ctx.lineTo(cx + p, cy + cs);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(cx, cy + p);
    ctx.lineTo(cx + cs, cy + p);
    ctx.stroke();
  }

  ctx.strokeStyle = "#0a84ff";
  ctx.lineWidth = 2;
  ctx.strokeRect(cx, cy, cs, cs);

  drawHandle(cx, cy);
  drawHandle(cx + cs, cy);
  drawHandle(cx, cy + cs);
  drawHandle(cx + cs, cy + cs);
}

/* =========================
   MOSAIC RENDER
   ========================= */

function renderMosaic() {
  ctx.setTransform(DPR, 0, 0, DPR, 0, 0);
  ctx.clearRect(0, 0, SIZE, SIZE);

  const cell = SIZE / state.gridSize;

  if (state.mode === "pixel") {
    drawPixels(ctx, state.quantized, state.gridSize, cell, 0, 0);
  } else {
    drawStuds(ctx, state.quantized, state.gridSize, cell, 0, 0);
  }
}

/* =========================
   IMAGE LOAD
   ========================= */

fileInput.addEventListener("change", e => {
  const file = e.target.files[0];
  if (!file) return;

  const img = new Image();
  img.onload = () => {
    state.img = img;

    const size = Math.min(img.width, img.height) * 0.7;
    state.crop = {
      x: (img.width - size) / 2,
      y: (img.height - size) / 2,
      size
    };

    state.isCropping = true;

    applyCrop.hidden = false;
    recropBtn.hidden = true;
    replaceBtn.hidden = true;
    controlsRow.hidden = true;
    exportPanel.hidden = true;

    chooseBtn.classList.add("disabled");
    renderCrop();
  };

  img.src = URL.createObjectURL(file);
});

/* =========================
   DRAG / RESIZE
   ========================= */

let drag = null;

canvas.addEventListener("pointerdown", e => {
  if (!state.isCropping) return;

  canvas.setPointerCapture(e.pointerId);

  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  const { scale, ox, oy } = getTransform();
  const { x, y, size } = state.crop;

  const cx = ox + x * scale;
  const cy = oy + y * scale;
  const cs = size * scale;

  const handles = [
    { id: "tl", x: cx, y: cy },
    { id: "tr", x: cx + cs, y: cy },
    { id: "bl", x: cx, y: cy + cs },
    { id: "br", x: cx + cs, y: cy + cs }
  ];

  for (const h of handles) {
    if (Math.hypot(px - h.x, py - h.y) < 10) {
      drag = {
        type: "resize",
        corner: h.id,
        anchor: {
          x: h.id.includes("l") ? cx + cs : cx,
          y: h.id.includes("t") ? cy + cs : cy
        }
      };
      return;
    }
  }

  if (px >= cx && px <= cx + cs && py >= cy && py <= cy + cs) {
    drag = { type: "move", dx: px - cx, dy: py - cy };
  }
});

window.addEventListener("pointermove", e => {
  if (!drag || !state.isCropping) return;

  const rect = canvas.getBoundingClientRect();
  const px = e.clientX - rect.left;
  const py = e.clientY - rect.top;

  const { scale } = getTransform();

  if (drag.type === "move") {
    let x = (px - drag.dx) / scale;
    let y = (py - drag.dy) / scale;

    x = clamp(x, 0, state.img.width - state.crop.size);
    y = clamp(y, 0, state.img.height - state.crop.size);

    state.crop.x = x;
    state.crop.y = y;
  }

  if (drag.type === "resize") {
    const ax = drag.anchor.x;
    const ay = drag.anchor.y;

    const sizePx = Math.max(
      Math.abs(px - ax),
      Math.abs(py - ay)
    );

    let size = sizePx / scale;
    size = clamp(size, 32, Math.min(state.img.width, state.img.height));

    let x = drag.corner.includes("l")
      ? (ax - sizePx) / scale
      : ax / scale;

    let y = drag.corner.includes("t")
      ? (ay - sizePx) / scale
      : ay / scale;

    x = clamp(x, 0, state.img.width - size);
    y = clamp(y, 0, state.img.height - size);

    state.crop = { x, y, size };
  }

  renderCrop();
});

window.addEventListener("pointerup", e => {
  if (e.pointerId) canvas.releasePointerCapture(e.pointerId);
  drag = null;
});

/* =========================
   APPLY CROP
   ========================= */

applyCrop.addEventListener("click", () => {
  const { x, y, size } = state.crop;

  const temp = document.createElement("canvas");
  temp.width = size;
  temp.height = size;

  const tctx = temp.getContext("2d");
  tctx.drawImage(state.img, x, y, size, size, 0, 0, size, size);

  state.imageData = tctx.getImageData(0, 0, size, size);
  state.isCropping = false;

  rebuildGrid();

  applyCrop.hidden = true;
  recropBtn.hidden = false;
  replaceBtn.hidden = false;
  controlsRow.hidden = false;
  exportPanel.hidden = false;

  renderMosaic();
});

/* =========================
   CONTROLS
   ========================= */

recropBtn.addEventListener("click", () => {
  state.isCropping = true;

  applyCrop.hidden = false;
  recropBtn.hidden = true;
  replaceBtn.hidden = true;
  controlsRow.hidden = true;
  exportPanel.hidden = true;

  renderCrop();
});

replaceBtn.addEventListener("click", () => {
  state.img = null;
  state.imageData = null;
  state.quantized = null;
  state.isCropping = false;

  fileInput.value = "";
  chooseBtn.classList.remove("disabled");

  applyCrop.hidden = true;
  recropBtn.hidden = true;
  replaceBtn.hidden = true;
  controlsRow.hidden = true;
  exportPanel.hidden = true;

  ctx.clearRect(0, 0, SIZE, SIZE);
});

gridSelect.addEventListener("change", () => {
  state.gridSize = Number(gridSelect.value);
  rebuildGrid();
  renderMosaic();
});

modeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    modeButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");
    state.mode = btn.dataset.mode;
    renderMosaic();
  });
});

/* =========================
   EXPORT PIECES LIST
   ========================= */

function saveMosaicImage() {
  if (!state.quantized) {
    alert("Nothing to save yet.");
    return;
  }

  // Create export canvas at exact grid resolution
  const exportSize = 1024; // nice quality
  const cell = exportSize / state.gridSize;

  const out = document.createElement("canvas");
  out.width = exportSize;
  out.height = exportSize;

  const octx = out.getContext("2d");

  if (state.mode === "pixel") {
    drawPixels(octx, state.quantized, state.gridSize, cell, 0, 0);
  } else {
    drawStuds(octx, state.quantized, state.gridSize, cell, 0, 0);
  }

  /* =========================
     WATERMARK
     ========================= */

  const padding = exportSize * 0.02;
  const fontSize = exportSize * 0.025;

  octx.font = `${fontSize}px Helvetica`;
  octx.fillStyle = "rgba(0,0,0,0.45)";
  octx.textBaseline = "bottom";

  octx.fillText(
    "made by @ravionry",
    padding,
    exportSize - padding
  );

  // Download
  const link = document.createElement("a");
  link.download = `Your Mosaik - ${state.gridSize}x${state.gridSize}.png`;
  link.href = out.toDataURL("image/png");
  link.click();
}

function exportPiecesListToClipboard() {
  if (!state.quantized || state.quantized.length === 0) {
    alert("Nothing to export yet.");
    return;
  }

  const counts = new Map();

  for (const px of state.quantized) {
    const key = `${px.legoId}|${px.legoName}`;
    counts.set(key, (counts.get(key) || 0) + 1);
  }

  const sorted = [...counts.entries()]
    .map(([key, count]) => {
      const [id, name] = key.split("|");
      return { id, name, count };
    })
    .sort((a, b) => b.count - a.count);

  let text = "";
  text += "LEGO Mosaic – Round Plates\n\n";
  text += `${state.gridSize} x ${state.gridSize} baseplate\n`;
  text += "Stud type: Round Plate 1x1\n\n";
  text += "Color breakdown:\n";

  let total = 0;
  for (const c of sorted) {
    text += `- ${c.name} (ID ${c.id}): ${c.count} pcs\n`;
    total += c.count;
  }

  text += `\nTotal pieces: ${total}\n`;

  navigator.clipboard.writeText(text)
    .then(() => alert("Pieces list copied to clipboard 📋"))
    .catch(err => {
      console.error(err);
      alert("Failed to copy pieces list.");
    });
}

function exportInstructionPDF() {
  if (!state.quantized) {
    alert("Nothing to export yet.");
    return;
  }

  const { jsPDF } = window.jspdf;
  const pdf = new jsPDF({
    orientation: "portrait",
    unit: "pt",
    format: "a4"
  });

  const cols = state.gridSize;
  const half = cols / 2;

  const quadrants = [
    { name: "Top Left",     x: 0,    y: 0 },
    { name: "Top Right",    x: half, y: 0 },
    { name: "Bottom Left",  x: 0,    y: half },
    { name: "Bottom Right", x: half, y: half }
  ];

  quadrants.forEach((q, pageIndex) => {
    if (pageIndex > 0) pdf.addPage();

    /* =========================
       HEADER
       ========================= */

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(18);
    pdf.text("LEGO Mosaic Instructions", 40, 40);

    pdf.setFontSize(12);
    pdf.text("Round Plate 1×1", 40, 65);
    pdf.text(`Baseplate: ${cols} × ${cols}`, 40, 85);
    pdf.text(`Quadrant: ${q.name}`, 40, 105);

    /* =========================
       PREP COLOR MAP
       ========================= */

    const colorMap = new Map();

    for (let y = q.y; y < q.y + half; y++) {
      for (let x = q.x; x < q.x + half; x++) {
        const px = state.quantized[y * cols + x];
        const key = `${px.r},${px.g},${px.b}`;

        if (!colorMap.has(key)) {
          colorMap.set(key, {
            r: px.r,
            g: px.g,
            b: px.b,
            count: 0,
            number: 0
          });
        }
        colorMap.get(key).count++;
      }
    }

    // assign numbers (sorted by usage)
    const palette = [...colorMap.values()].sort((a, b) => b.count - a.count);
    palette.forEach((c, i) => (c.number = i + 1));

    /* =========================
       RENDER INSTRUCTION GRID
       ========================= */

    const diagramSize = 320;
    const cell = diagramSize / half;

    const temp = document.createElement("canvas");
    temp.width = diagramSize;
    temp.height = diagramSize;

    const tctx = temp.getContext("2d");
    tctx.font = `${Math.floor(cell * 0.45)}px Helvetica`;
    tctx.textAlign = "center";
    tctx.textBaseline = "middle";

    for (let y = q.y; y < q.y + half; y++) {
      for (let x = q.x; x < q.x + half; x++) {
        const px = state.quantized[y * cols + x];
        const key = `${px.r},${px.g},${px.b}`;
        const c = colorMap.get(key);

        const dx = (x - q.x) * cell;
        const dy = (y - q.y) * cell;

        // square fill
        tctx.fillStyle = `rgb(${c.r},${c.g},${c.b})`;
        tctx.fillRect(dx, dy, cell, cell);

        // square border
        tctx.strokeStyle = "rgba(0,0,0,0.25)";
        tctx.strokeRect(dx, dy, cell, cell);

        // number
        tctx.fillStyle = "rgba(0,0,0,0.85)";
        tctx.fillText(
          c.number,
          dx + cell / 2,
          dy + cell / 2
        );
      }
    }

    pdf.addImage(temp.toDataURL("image/png"), "PNG", 40, 130, diagramSize, diagramSize);

    /* =========================
       HORIZONTAL PIECES LIST
       ========================= */

    let legendX = 40;
    let legendY = 130 + diagramSize + 30;

    pdf.setFont("helvetica", "bold");
    pdf.setFontSize(12);
    pdf.text("Pieces Needed (This Quadrant)", legendX, legendY);

    legendY += 18;
    pdf.setFont("helvetica", "normal");
    pdf.setFontSize(10);

    const itemWidth = 120;

    palette.forEach((c, i) => {
      const x = legendX + (i % 4) * itemWidth;
      const y = legendY + Math.floor(i / 4) * 22;

      // number
      pdf.text(String(c.number), x, y);

      // color square
      pdf.setFillColor(c.r, c.g, c.b);
      pdf.rect(x + 12, y - 10, 14, 14, "F");
      pdf.rect(x + 12, y - 10, 14, 14);

      // count
      pdf.text(`${c.count} pcs`, x + 34, y);
    });

    /* =========================
       FOOTER
       ========================= */

    pdf.setFontSize(9);
    pdf.setTextColor(120);
    pdf.text("made by @ravionry", 40, 820);
  });

  pdf.save("Your Mosaik Creation.pdf");
}

/* =========================
   EXPORT BUTTON BINDING
   ========================= */

exportPiecesBtn.addEventListener("click", exportPiecesListToClipboard);
const exportPDFBtn = document.getElementById("exportPDF");
exportPDFBtn.addEventListener("click", exportInstructionPDF);
saveImageBtn.addEventListener("click", saveMosaicImage);