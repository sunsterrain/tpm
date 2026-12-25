const flattenToolResultContent = (content) =>
  Array.isArray(content)
    ? content.flatMap((item) =>
        item?.type === "tool_result"
          ? flattenToolResultContent(item.content)
          : item?.type === "tm_blob_file" && item.metadata?.fileFormat === "pdf"
            ? [item]
            : [],
      )
    : [];
export const summarizeAttachmentSizes = (items) => {
  let totalSizeInMB = 0;
  let totalSizeInPages = 0;
  for (const item of items) {
    for (const contentPart of flattenToolResultContent(item.content)) {
      totalSizeInMB += (contentPart.metadata?.size || 0) / 1048576;
      totalSizeInPages += contentPart.metadata?.numPages || 0;
    }
  }
  return {
    totalSizeInMB,
    totalSizeInPages,
  };
};
