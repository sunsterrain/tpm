export const revokeBlobUrls = (items) => {
  items.forEach((item) => {
    const blobURL = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
    if (blobURL?.startsWith("blob:")) {
      URL.revokeObjectURL(blobURL);
    }
  });
};
