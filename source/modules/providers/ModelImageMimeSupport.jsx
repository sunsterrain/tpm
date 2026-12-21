let s = [
    "image/png",
    "image/jpeg",
    "image/webp",
    "application/pdf",
    "text/plain",
  ],
  isGemini3OrNewer = (o) => Number(o?.modelID?.match(/gemini-(\d+)/)?.[1]) >= 3;
const isImageMimeTypeSupported = ({ modelInfo, mimeType }) => {
  switch (modelInfo?.apiType) {
    case "claude":
    case "bedrock-claude":
    case "openai-response-api":
      return true;
    case "gemini":
      return isGemini3OrNewer(modelInfo) && s.includes(mimeType);
    default:
      return false;
  }
};
export { isImageMimeTypeSupported, isGemini3OrNewer };
