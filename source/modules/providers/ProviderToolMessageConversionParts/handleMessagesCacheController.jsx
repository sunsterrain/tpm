import { E, C } from "../ProviderToolMessageConversion.jsx";
import { ContextWindowTruncation_e } from "../../chat/ContextWindowTruncation.jsx";
import { XP as ChatUtilities_XP } from "../../ChatUtilities.jsx";
import * as Lodash from "lodash";
import { handleBlockCacheController } from "./handleBlockCacheController.jsx";
export const handleMessagesCacheController = async ({
  messages,
  cacheController,
  blobStorageController,
  pdfSupported,
  externalImageURLSupported = true
}) => {
  let {
      totalSizeInPages,
      totalSizeInMB
    } = ChatUtilities_XP(messages),
    f = pdfSupported && totalSizeInPages <= 100 && totalSizeInMB <= 25;
  return ((o = []) => o.map(o => {
    let l = Lodash.default.pickBy(Lodash.default.pick(o, E[o.role] || []), o => null != o);
    return Array.isArray(l.content) && (l.content = C(l.content, {
      role: l.role
    })), l;
  }))(await Promise.all(messages.map(async o => {
    if (Array.isArray(o.content)) {
      let s = (await Promise.all(o.content.map(o => handleBlockCacheController({
        block: o,
        cacheController,
        blobStorageController,
        pdfSupported: f,
        externalImageURLSupported
      })))).filter(Boolean);
      return (s = ContextWindowTruncation_e(s)).some(o => "image" === o.type) && !s.some(o => "text" === o.type && (o.text || "").trim()) && (s = s.map(o => "text" === o.type ? {
        ...o,
        text: "(Image)"
      } : o)), {
        ...o,
        content: s
      };
    }
    return o;
  })));
};
