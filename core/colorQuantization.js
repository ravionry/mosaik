/**
 * Quantize RGB pixels to the nearest LEGO color.
 * Uses perceptual weighting + soft bias for special finishes.
 *
 * @param {Array<{ r:number, g:number, b:number }>} pixels
 * @param {Array<{ id:number, name:string, r:number, g:number, b:number }>} palette
 * @returns {Array<{ r:number, g:number, b:number, legoId:number, legoName:string }>}
 */

export function quantizePixels(pixels, palette) {
  if (!Array.isArray(pixels)) {
    throw new TypeError("quantizePixels expects an array of pixels");
  }

  if (!Array.isArray(palette) || palette.length === 0) {
    throw new Error("Palette must be a non-empty array");
  }

  return pixels.map(pixel => {
    let best = null;
    let bestDist = Infinity;

    for (const color of palette) {
      let d = perceptualDistance(pixel, color);

      // soft bias against special finishes
      if (isSpecialFinish(color.name)) {
        d *= 1.15;
      }

      if (d < bestDist) {
        bestDist = d;
        best = color;
      }
    }

    if (!best) {
      throw new Error("Failed to quantize pixel");
    }

    return {
      r: best.r,
      g: best.g,
      b: best.b,
      legoId: best.id,
      legoName: best.name
    };
  });
}

/* =========================
   Helpers (private)
   ========================= */

/**
 * Perceptual RGB distance
 * Weighted to favor green, then blue, then red
 */
function perceptualDistance(a, b) {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;

  return (
    2 * dr * dr +
    4 * dg * dg +
    3 * db * db
  );
}

/**
 * Identify LEGO special finishes
 * (kept soft, not excluded)
 */
function isSpecialFinish(name) {
  return /Trans|Pearl|Chrome|Metallic|Glow/i.test(name);
}