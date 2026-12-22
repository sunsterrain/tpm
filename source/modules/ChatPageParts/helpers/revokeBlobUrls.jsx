export let revokeBlobUrls = (items) => {
  items.forEach((item) => {
    let text = typeof item == "string" ? item : item.metadata?.memoryBlobURL;
    text?.startsWith("blob:") && URL.revokeObjectURL(text);
  });
};
