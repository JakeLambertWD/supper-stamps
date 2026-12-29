const MAX_WIDTH = 1600;
const JPEG_QUALITY = 0.85;

/** Turns any picture the browser can open into a JPEG that is small enough for the site. */
export async function shrinkPhoto(file: File): Promise<Blob> {
  const picture = await createImageBitmap(file);
  const scale = Math.min(1, MAX_WIDTH / picture.width);

  const canvas = document.createElement("canvas");
  canvas.width = Math.round(picture.width * scale);
  canvas.height = Math.round(picture.height * scale);

  const context = canvas.getContext("2d");
  if (!context) throw new Error("Canvas is not available");

  // JPEG has no transparency, so see-through areas would otherwise turn black.
  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, canvas.width, canvas.height);
  context.drawImage(picture, 0, 0, canvas.width, canvas.height);
  picture.close();

  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => (blob ? resolve(blob) : reject(new Error("Could not save as JPEG"))),
      "image/jpeg",
      JPEG_QUALITY,
    );
  });
}
