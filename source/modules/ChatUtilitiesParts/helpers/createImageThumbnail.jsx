export function createImageThumbnail(
  blob,
  maxWidth = 350,
  maxHeight = 350,
  quality = 0.8,
) {
  return new Promise((resolve) => {
    const canvasElement = document.createElement("canvas");
    const context = canvasElement.getContext("2d");
    const image = new Image();
    image.onload = () => {
      let { width, height } = image;
      if (width > height) {
        if (width > maxWidth) {
          height = (height * maxWidth) / width;
          width = maxWidth;
        }
      } else if (height > maxHeight) {
        width = (width * maxHeight) / height;
        height = maxHeight;
      }
      canvasElement.width = width;
      canvasElement.height = height;
      context.drawImage(image, 0, 0, width, height);
      canvasElement.toBlob(resolve, blob.type, quality);
    };
    image.src = URL.createObjectURL(blob);
  });
}
