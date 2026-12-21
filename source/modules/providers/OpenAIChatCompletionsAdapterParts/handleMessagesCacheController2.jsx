import { AttachmentTextExtractionApi, ChatUtilitiesApi } from "../OpenAIChatCompletionsAdapter.jsx";
import * as Lodash from "lodash";
export const handleMessagesCacheController2 = async ({
  messages,
  cacheController,
  blobStorageController
}) => {
  let c = async o => {
    let s = o.metaBlobs?.find(s => s.id === o.reasoning_details.metaBlobID);
    if (!s) return null;
    try {
      let {
        rawText
      } = await (0, AttachmentTextExtractionApi.parseAttachmentWithCache)(s, {
        cacheController,
        blobStorageController
      });
      return (0, ChatUtilitiesApi.tryParseJson)(rawText);
    } catch (error) {
      return console.warn("Unable to read OpenRouter reasoning details, sending the message without them.", error), null;
    }
  };
  return await Promise.all(messages.map(async o => {
    if (!o.reasoning_details || Array.isArray(o.reasoning_details) || "object" != typeof o.reasoning_details || !o.reasoning_details.metaBlobID) return o;
    let l = await c(o);
    return l ? {
      ...o,
      reasoning_details: l
    } : Lodash.default.omit(o, "reasoning_details");
  }));
};
