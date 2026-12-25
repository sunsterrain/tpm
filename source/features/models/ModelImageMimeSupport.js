const items = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
  "text/plain",
];

export const isGemini3OrNewer = (modelInfo) =>
  Number(modelInfo?.modelID?.match(/gemini-(\d+)/)?.[1]) >= 3;

export const isImageMimeTypeSupported = ({ modelInfo, mimeType }) => {
  switch (modelInfo?.apiType) {
    case "claude":
    case "bedrock-claude":
    case "openai-response-api":
      return true;
    case "gemini":
      return isGemini3OrNewer(modelInfo) && items.includes(mimeType);
    default:
      return false;
  }
};
