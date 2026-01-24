/**
 * Center-crop an image to a square.
 *
 * @param {{ width:number, height:number, data:Uint8ClampedArray }} image
 * @returns {{ width:number, height:number, data:Uint8ClampedArray }}
 */
export function cropToSquare(image) {
  const { width, height, data } = image;

  const size = Math.min(width, height);
  const offsetX = Math.floor((width - size) / 2);
  const offsetY = Math.floor((height - size) / 2);

  const cropped = new Uint8ClampedArray(size * size * 4);

  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const srcIndex =
        ((y + offsetY) * width + (x + offsetX)) * 4;
      const dstIndex =
        (y * size + x) * 4;

      cropped[dstIndex]     = data[srcIndex];
      cropped[dstIndex + 1] = data[srcIndex + 1];
      cropped[dstIndex + 2] = data[srcIndex + 2];
      cropped[dstIndex + 3] = data[srcIndex + 3];
    }
  }

  return {
    width: size,
    height: size,
    data: cropped
  };
}