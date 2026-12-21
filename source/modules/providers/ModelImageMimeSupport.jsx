let s = ["image/png", "image/jpeg", "image/webp", "application/pdf", "text/plain"],
  l = o => Number(o?.modelID?.match(/gemini-(\d+)/)?.[1]) >= 3;
const ModelImageMimeSupport_U = ({
  modelInfo,
  mimeType
}) => {
  switch (modelInfo?.apiType) {
    case "claude":
    case "bedrock-claude":
    case "openai-response-api":
      return true;
    case "gemini":
      return l(modelInfo) && s.includes(mimeType);
    default:
      return false;
  }
};
export { ModelImageMimeSupport_U, l as u };
