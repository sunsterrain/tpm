export const revokeBlobUrls = (items: Array<string | { metadata?: any }>) => {
  items.forEach((item) => {
    const blobURL =
      typeof item == "string" ? item : (item.metadata?.memoryBlobURL as string | undefined);
    if (blobURL?.startsWith("blob:")) {
      URL.revokeObjectURL(blobURL);
    }
  });
};
