export const revokeBlobUrls = (
  items: Array<string | { metadata?: { memoryBlobURL?: string } | null }>,
) => {
  items.forEach((item) => {
    const blobURL = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
    if (blobURL?.startsWith("blob:")) {
      URL.revokeObjectURL(blobURL);
    }
  });
};
