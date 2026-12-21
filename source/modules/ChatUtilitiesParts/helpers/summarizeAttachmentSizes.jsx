let callback6 = (value2) =>
  Array.isArray(value2)
    ? value2.flatMap((item) =>
        item?.type === "tool_result"
          ? callback6(item.content)
          : item?.type === "tm_blob_file" && item.metadata?.fileFormat === "pdf"
            ? [item]
            : [],
      )
    : [];
export let summarizeAttachmentSizes = (items) => {
  let number = 0,
    number2 = 0;
  for (let item of items)
    for (let item2 of callback6(item.content)) {
      number += (item2.metadata?.size || 0) / 1048576;
      number2 += item2.metadata?.numPages || 0;
    }
  return {
    totalSizeInMB: number,
    totalSizeInPages: number2,
  };
};
