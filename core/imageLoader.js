/**
 * Load an image file and return raw pixel data.
 * @param {File} file
 * @returns {Promise<{ width: number, height: number, data: Uint8ClampedArray }>}
 */
export async function loadImage(file) {
  if (!(file instanceof File)) {
    throw new TypeError("loadImage expects a File");
  }

  if (!file.type.startsWith("image/")) {
    throw new Error("Selected file is not an image");
  }

  const bitmap = await createImageBitmap(file).catch(() => {
    throw new Error("Failed to decode image");
  });

  const canvas = document.createElement("canvas");
  canvas.width = bitmap.width;
  canvas.height = bitmap.height;

  const ctx = canvas.getContext("2d");
  if (!ctx) {
    throw new Error("Failed to acquire canvas context");
  }

  ctx.drawImage(bitmap, 0, 0);

  const imageData = ctx.getImageData(
    0,
    0,
    bitmap.width,
    bitmap.height
  );

  return {
    width: bitmap.width,
    height: bitmap.height,
    data: imageData.data
  };
}