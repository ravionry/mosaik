/* =========================
   PIXEL VIEW
   ========================= */

export function drawPixels(ctx, pixels, cols, cellSize, ox = 0, oy = 0) {
  let i = 0;

  for (let y = 0; y < cols; y++) {
    for (let x = 0; x < cols; x++) {
      const { r, g, b, legoName } = pixels[i++];

      ctx.save();
      ctx.globalAlpha = isTransparent(legoName) ? 0.6 : 1;

      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fillRect(
        ox + x * cellSize,
        oy + y * cellSize,
        cellSize,
        cellSize
      );

      ctx.restore();
    }
  }
}

/* =========================
   STUD VIEW
   ========================= */

export function drawStuds(ctx, pixels, cols, cellSize, ox = 0, oy = 0) {
  let i = 0;

  const radius = cellSize * 0.42;
  const highlightOffset = radius * 0.35;

  for (let y = 0; y < cols; y++) {
    for (let x = 0; x < cols; x++) {
      const { r, g, b, legoName } = pixels[i++];

      const cx = ox + x * cellSize + cellSize / 2;
      const cy = oy + y * cellSize + cellSize / 2;

      ctx.save();

      // transparency
      ctx.globalAlpha = isTransparent(legoName) ? 0.6 : 1;

      /* ---- base stud ---- */
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.fillStyle = `rgb(${r},${g},${b})`;
      ctx.fill();

      /* ---- pearl / metallic highlight ---- */
      if (isSpecialFinish(legoName)) {
        ctx.beginPath();
        ctx.arc(
          cx - highlightOffset,
          cy - highlightOffset,
          radius * 0.55,
          0,
          Math.PI * 2
        );
        ctx.fillStyle = `rgba(255,255,255,0.25)`;
        ctx.fill();
      }

      /* ---- stud edge ---- */
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(0,0,0,0.18)`;
      ctx.lineWidth = Math.max(1, cellSize * 0.05);
      ctx.stroke();

      ctx.restore();
    }
  }
}

/* =========================
   HELPERS
   ========================= */

function isTransparent(name = "") {
  return /^Trans/i.test(name);
}

function isSpecialFinish(name = "") {
  return /Pearl|Metallic|Chrome|Glow/i.test(name);
}