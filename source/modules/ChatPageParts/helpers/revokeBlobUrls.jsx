export const revokeBlobUrls = (items) => {
  items.forEach((item) => {
    const text = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
    if (text?.startsWith("blob:")) {
      URL.revokeObjectURL(text);
    }
  });
};
