export let getTextOrContent = (text) =>
  typeof text == "string"
    ? text
    : typeof text?.content == "string"
      ? text.content
      : "";
export let getAttachmentFiles = (value) =>
  Array.isArray(value?.attachmentFiles) ? value.attachmentFiles : [];
export let mergeIntoMessageField = (value, value2, value3) => {
  let object = value?.[value2],
    text =
      object && typeof object == "object"
        ? {
            ...object,
            ...value3,
          }
        : {
            content: getTextOrContent(object),
            ...value3,
          },
    textOrContent = getTextOrContent(text),
    attachmentFiles = getAttachmentFiles(text),
    matches = textOrContent.length > 0 && textOrContent.length <= 16e3,
    matches2 = attachmentFiles.length > 0;
  if (!matches && !matches2) {
    let { [value2]: value4, ...value5 } = value || {};
    return value5;
  }
  return {
    ...value,
    [value2]: {
      content: matches ? textOrContent : "",
      ...(matches2
        ? {
            attachmentFiles: attachmentFiles,
          }
        : {}),
    },
  };
};
