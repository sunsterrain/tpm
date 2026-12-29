import { md5Hash } from "../../../shared/utils/encryption.ts";
import { formatSearchLabel } from "../../chat/conversation/WebSearchActionLabels.ts";
import { captureException } from "@sentry/browser";

export const buildGroundingToolCalls = (groundingMetadata: any) => {
  try {
    if (!groundingMetadata || typeof groundingMetadata != "object") return null;
    const functionCalls = (
      Array.isArray(groundingMetadata.webSearchQueries) ? groundingMetadata.webSearchQueries : []
    ).map((webSearchQuery: string, index: number) => {
      const id = `gws_call_${md5Hash(`gemini:${index}:${webSearchQuery}`)}`;
      const formatSearchLabelResult = webSearchQuery
        ? formatSearchLabel(webSearchQuery)
        : undefined;
      return {
        id,
        provider: "gemini",
        toolName: "web_search",
        ...(formatSearchLabelResult
          ? {
              description: formatSearchLabelResult,
            }
          : {}),
      };
    });
    return functionCalls.length > 0
      ? {
          version: 1,
          calls: functionCalls,
        }
      : null;
  } catch (error) {
    console.error("Failed to build webSearch (gemini)", error);
    captureException(error);
    return null;
  }
};
