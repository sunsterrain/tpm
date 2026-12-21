export let revokeBlobUrls = (items) => {
  items.forEach((item) => {
    let text = "string" == typeof item ? item : item.metadata?.memoryBlobURL;
    text?.startsWith("blob:") && URL.revokeObjectURL(text);
  });
};
