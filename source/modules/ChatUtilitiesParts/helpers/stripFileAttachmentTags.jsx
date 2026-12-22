const stripFileAttachmentTags = (text) =>
  text?.replace(/<(FILE_ATTACHMENT|FILE_CONTENT)\b[^>]*>.*?<\/\1>/gs, "");
export { stripFileAttachmentTags };
