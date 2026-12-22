export function createImageThumbnail(
  blob,
  value2 = 350,
  value3 = 350,
  value4 = 0.8,
) {
  return new Promise((resolve) => {
    const element = document.createElement("canvas");
    const context = element.getContext("2d");
    const image = new Image();
    image.onload = () => {
      let { width, height } = image;
      if (width > height) {
        if (width > value2) {
          height = (height * value2) / width;
          width = value2;
        }
      } else if (height > value3) {
        width = (width * value3) / height;
        height = value3;
      }
      element.width = width;
      element.height = height;
      context.drawImage(image, 0, 0, width, height);
      element.toBlob(resolve, blob.type, value4);
    };
    image.src = URL.createObjectURL(blob);
  });
}
