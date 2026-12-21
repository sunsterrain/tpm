import {
  TM_ATTACHMENT_URL_PREFIX,
  TM_ATTACHMENT_HASH_PREFIX,
} from "../state/ApplicationConstants.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
let r = () =>
    RegExp(
      `(?:${TM_ATTACHMENT_URL_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${TM_ATTACHMENT_HASH_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`,
      "g",
    ),
  extractAttachmentRefIds = (e) =>
    "string" == typeof e
      ? [...new Set([...e.matchAll(r())].map((e) => e[1]))]
      : [];
const replaceAttachmentReferences = ({ html, urls }) =>
  "string" == typeof html ? html.replace(r(), (e, r) => urls?.[r] || e) : html;
let ATTACHMENT_REF_TYPE = "tm_attachment_ref",
  handleContentAttachments = ({ content, attachments }) =>
    Array.isArray(content)
      ? content
          .map((e) =>
            (({ part, attachments: t }) => {
              if (part?.type !== ATTACHMENT_REF_TYPE) return part;
              let r = t?.[part.id];
              return r
                ? "boolean" == typeof part.includeFullText
                  ? {
                      ...r,
                      includeFullText: part.includeFullText,
                    }
                  : r
                : part;
            })({
              part: e,
              attachments,
            }),
          )
          .filter(Boolean)
      : content,
  l = (e) =>
    Array.isArray(e)
      ? e
          .filter((e) => e?.type === ATTACHMENT_REF_TYPE && e.id)
          .map((e) => e.id)
      : [],
  o = (e) => [...l(e?.content), ...l(e?.metaBlobs)],
  collectReferencedAttachmentIds = (e) => [
    ...new Set(
      (e || []).flatMap((e) =>
        e?.type === "tm_multi_responses"
          ? (e.responses || []).flatMap((e) =>
              collectReferencedAttachmentIds(e?.messages),
            )
          : [
              ...o(e),
              ...l(e?.pluginResponse?.data?.cards),
              ...l(e?.pluginResponse?.files),
              ...extractAttachmentRefIds(getMessageText(e?.content)),
              ...extractAttachmentRefIds(e?.pluginResponse?.data),
            ],
      ),
    ),
  ],
  handleMessagesGetAttachmentsByIDs = async ({
    messages,
    getAttachmentsByIDs,
  }) => {
    if (!Array.isArray(messages)) return messages;
    let r = [...new Set(messages.flatMap(o))];
    if (!r.length) return messages;
    let a = new Map(
        ((await getAttachmentsByIDs?.(r)) || [])
          .filter(Boolean)
          .map((e) => [e.id, e]),
      ),
      n = Object.fromEntries(
        r.map((e) => [
          e,
          a.get(e) || {
            type: "text",
            text: "[Attachment deleted]",
          },
        ]),
      );
    return messages.map((e) =>
      o(e).length
        ? {
            ...e,
            content: handleContentAttachments({
              content: e.content,
              attachments: n,
            }),
            metaBlobs: handleContentAttachments({
              content: e.metaBlobs,
              attachments: n,
            }),
          }
        : e,
    );
  };
const toAttachmentReference = (e) => ({
  type: ATTACHMENT_REF_TYPE,
  id: e.id,
});
export { extractAttachmentRefIds, replaceAttachmentReferences };
export {
  ATTACHMENT_REF_TYPE,
  handleContentAttachments,
  toAttachmentReference,
  collectReferencedAttachmentIds,
  handleMessagesGetAttachmentsByIDs,
};
