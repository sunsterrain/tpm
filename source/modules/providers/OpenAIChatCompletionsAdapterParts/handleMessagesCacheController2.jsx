import "../OpenAIChatCompletionsAdapter.jsx";
import { tryParseJson } from "../../ChatUtilities.jsx";
import { parseAttachmentWithCache } from "../../attachments/AttachmentTextExtraction.jsx";
import * as Lodash from "lodash";
export const handleMessagesCacheController2 = async ({
  messages,
  cacheController,
  blobStorageController,
}) => {
  let c = async (o) => {
    let s = o.metaBlobs?.find((s) => s.id === o.reasoning_details.metaBlobID);
    if (!s) return null;
    try {
      let { rawText } = await parseAttachmentWithCache(s, {
        cacheController,
        blobStorageController,
      });
      return tryParseJson(rawText);
    } catch (error) {
      console.warn(
        "Unable to read OpenRouter reasoning details, sending the message without them.",
        error,
      );
      return null;
    }
  };
  return await Promise.all(
    messages.map(async (o) => {
      if (
        !o.reasoning_details ||
        Array.isArray(o.reasoning_details) ||
        "object" != typeof o.reasoning_details ||
        !o.reasoning_details.metaBlobID
      )
        return o;
      let l = await c(o);
      return l
        ? {
            ...o,
            reasoning_details: l,
          }
        : Lodash.default.omit(o, "reasoning_details");
    }),
  );
};
