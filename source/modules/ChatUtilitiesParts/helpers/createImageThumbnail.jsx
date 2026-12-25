export function createImageThumbnail(
  blob,
  maxWidth = 350,
  maxHeight = 350,
  quality = 0.8,
) {
  return new Promise((resolve) => {
    const element = document.createElement("canvas");
    const context = element.getContext("2d");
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
      element.width = width;
      element.height = height;
      context.drawImage(image, 0, 0, width, height);
      element.toBlob(resolve, blob.type, quality);
    };
    image.src = URL.createObjectURL(blob);
  });
}
