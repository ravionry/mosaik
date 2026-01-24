/**
 * Clamp a number between min and max.
 *
 * @param {number} value
 * @param {number} min
 * @param {number} max
 * @returns {number}
 */
export function clamp(value, min, max) {
  if (
    typeof value !== "number" ||
    typeof min !== "number" ||
    typeof max !== "number"
  ) {
    throw new TypeError("clamp expects numbers");
  }

  return Math.min(max, Math.max(min, value));
}

/**
 * Squared Euclidean distance between two RGB colors.
 *
 * @param {{ r:number, g:number, b:number }} a
 * @param {{ r:number, g:number, b:number }} b
 * @returns {number}
 */
export function colorDistanceSq(a, b) {
  const dr = a.r - b.r;
  const dg = a.g - b.g;
  const db = a.b - b.b;
  return dr * dr + dg * dg + db * db;
}

/**
 * Linear interpolation.
 *
 * @param {number} a
 * @param {number} b
 * @param {number} t 0..1
 * @returns {number}
 */
export function lerp(a, b, t) {
  return a + (b - a) * t;
}
