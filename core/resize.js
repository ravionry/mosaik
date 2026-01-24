/**
 * Resize an ImageData-like source to a fixed grid using nearest neighbor.
 *
 * @param {{ width:number, height:number, data:Uint8ClampedArray }} src
 * @param {number} targetW
 * @param {number} targetH
 * @returns {{
 *   width: number,
 *   height: number,
 *   pixels: Array<{ r:number, g:number, b:number }>
 * }}
 */
export function resizeImage(src, targetW, targetH) {
  const { width: sw, height: sh, data } = src;

  if (!sw || !sh || !data) {
    throw new Error("resizeImage: invalid source image");
  }

  const pixels = new Array(targetW * targetH);

  for (let y = 0; y < targetH; y++) {
    for (let x = 0; x < targetW; x++) {
      // nearest-neighbor source pixel
      const sx = Math.min(
        sw - 1,
        Math.floor((x / targetW) * sw)
      );
      const sy = Math.min(
        sh - 1,
        Math.floor((y / targetH) * sh)
      );

      const si = (sy * sw + sx) * 4;

      pixels[y * targetW + x] = {
        r: data[si],
        g: data[si + 1],
        b: data[si + 2]
      };
    }
  }

  return {
    width: targetW,
    height: targetH,
    pixels
  };
}