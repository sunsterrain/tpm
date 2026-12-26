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
  changes,
) => {
  const draft = previousDraftContent?.[draftKey];
  const text =
    draft && typeof draft == "object"
      ? {
          ...draft,
          ...changes,
        }
      : {
          content: getTextOrContent(draft),
          ...changes,
        };
  const textOrContent = getTextOrContent(text);
  const attachmentFiles = getAttachmentFiles(text);
  const hasMergeableText =
    textOrContent.length > 0 && textOrContent.length <= 16_000;
  const hasAttachmentFiles = attachmentFiles.length > 0;
  if (!hasMergeableText && !hasAttachmentFiles) {
    const { [draftKey]: removedDraft, ...rest } = previousDraftContent || {};
    return rest;
  }
  return {
    ...previousDraftContent,
    [draftKey]: {
      content: hasMergeableText ? textOrContent : "",
      ...(hasAttachmentFiles
        ? {
            attachmentFiles,
          }
        : {}),
    },
  };
};
