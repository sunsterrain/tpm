import type { Model } from "../../shared/types";
const SUPPORTED_IMAGE_TYPES = [
  "image/png",
  "image/jpeg",
  "image/webp",
  "application/pdf",
  "text/plain",
];

export const isGemini3OrNewer = (modelInfo: Model) =>
  Number(modelInfo?.modelID?.match(/gemini-(\d+)/)?.[1]) >= 3;

export const isImageMimeTypeSupported = ({
  modelInfo,
  mimeType,
}: {
  modelInfo: Model;
  mimeType: string | undefined;
}) => {
  switch (modelInfo?.apiType) {
    case "claude":
    case "bedrock-claude":
    case "openai-response-api":
      return true;
    case "gemini":
      return isGemini3OrNewer(modelInfo) && SUPPORTED_IMAGE_TYPES.includes(mimeType!);
    default:
      return false;
  }
};
