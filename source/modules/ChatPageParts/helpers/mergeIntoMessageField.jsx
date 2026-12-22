export const getTextOrContent = (text) =>
  typeof text == "string"
    ? text
    : typeof text?.content == "string"
      ? text.content
      : "";
export const getAttachmentFiles = (draftContentEntry) =>
  Array.isArray(draftContentEntry?.attachmentFiles)
    ? draftContentEntry.attachmentFiles
    : [];
export const mergeIntoMessageField = (
  previousDraftContent,
  draftKey,
  value3,
) => {
  const object = previousDraftContent?.[draftKey];
  const text =
    object && typeof object == "object"
      ? {
          ...object,
          ...value3,
        }
      : {
          content: getTextOrContent(object),
          ...value3,
        };
  const textOrContent = getTextOrContent(text);
  const attachmentFiles = getAttachmentFiles(text);
  const matches = textOrContent.length > 0 && textOrContent.length <= 16e3;
  const matches2 = attachmentFiles.length > 0;
  if (!matches && !matches2) {
    const { [draftKey]: value4, ...rest } = previousDraftContent || {};
    return rest;
  }
  return {
    ...previousDraftContent,
    [draftKey]: {
      content: matches ? textOrContent : "",
      ...(matches2
        ? {
            attachmentFiles,
          }
        : {}),
    },
  };
};
