export async function getCroppedImg(
  image: HTMLImageElement, 
  pixelCrop: any
): Promise<string> {
  const canvas = document.createElement('canvas');
  const ctx = canvas.getContext('2d');

  if (!ctx) throw new Error("No 2d context");

  // IMPORTANT: Calculate the ratio between the real image size and the displayed size
  // naturalWidth = Original File Width (e.g. 3000px)
  // width = Displayed CSS Width (e.g. 400px on mobile)
  const scaleX = image.naturalWidth / image.width;
  const scaleY = image.naturalHeight / image.height;

  // Set the canvas size to the ACTUAL resolution of the original image
  canvas.width = Math.floor(pixelCrop.width * scaleX);
  canvas.height = Math.floor(pixelCrop.height * scaleY);

  ctx.imageSmoothingQuality = 'high';

  ctx.drawImage(
    image,
    // Source: Multiply the CSS coordinates by the scale factor
    pixelCrop.x * scaleX,
    pixelCrop.y * scaleY,
    pixelCrop.width * scaleX,
    pixelCrop.height * scaleY,
    // Destination: Draw it starting at 0,0 on the canvas
    0,
    0,
    canvas.width,
    canvas.height
  );

  // Return as JPEG
  return canvas.toDataURL('image/jpeg', 0.9);
}