import {
  claudeMessageFields,
  sanitizeClaudeContentBlocks,
} from "../ProviderToolMessageConversion.jsx";
import { joinTextParts } from "../../chat/ContextWindowTruncation.jsx";
import { summarizeAttachmentSizes } from "../../ChatUtilities.jsx";
import * as Lodash from "lodash";
import { handleBlockCacheController } from "./handleBlockCacheController.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalImageURLSupported = true,
}) => {
  let { totalSizeInPages, totalSizeInMB } = summarizeAttachmentSizes(messages),
    f = pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return ((o = []) =>
    o.map((o) => {
      let l = Lodash.default.pickBy(
        Lodash.default.pick(o, claudeMessageFields[o.role] || []),
        (o) => null != o,
      );
      Array.isArray(l.content) &&
        (l.content = sanitizeClaudeContentBlocks(l.content, {
          role: l.role,
        }));
      return l;
    }))(
    await Promise.all(
      messages.map(async (o) => {
        if (Array.isArray(o.content)) {
          let s = (
            await Promise.all(
              o.content.map((o) =>
                handleBlockCacheController({
                  block: o,
                  cacheController,
                  blobStorageController,
                  pdfSupported: f,
                  externalImageURLSupported,
                }),
              ),
            )
          ).filter(Boolean);
          (s = joinTextParts(s)).some((o) => "image" === o.type) &&
            !s.some((o) => "text" === o.type && (o.text || "").trim()) &&
            (s = s.map((o) =>
              "text" === o.type
                ? {
                    ...o,
                    text: "(Image)",
                  }
                : o,
            ));
          return {
            ...o,
            content: s,
          };
        }
        return o;
      }),
    ),
  );
};
