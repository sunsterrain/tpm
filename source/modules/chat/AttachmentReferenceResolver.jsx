import { ApplicationConstants_N, ApplicationConstants_L } from "../state/ApplicationConstants.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
let r = () => RegExp(`(?:${ApplicationConstants_N.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${ApplicationConstants_L.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`, "g"),
  a = e => "string" == typeof e ? [...new Set([...e.matchAll(r())].map(e => e[1]))] : [];
const AttachmentReferenceResolver_Y = ({
  html,
  urls
}) => "string" == typeof html ? html.replace(r(), (e, r) => urls?.[r] || e) : html;
let i = "tm_attachment_ref",
  handleContentAttachments = ({
    content,
    attachments
  }) => Array.isArray(content) ? content.map(e => (({
    part,
    attachments: t
  }) => {
    if (part?.type !== i) return part;
    let r = t?.[part.id];
    return r ? "boolean" == typeof part.includeFullText ? {
      ...r,
      includeFullText: part.includeFullText
    } : r : part;
  })({
    part: e,
    attachments
  })).filter(Boolean) : content,
  l = e => Array.isArray(e) ? e.filter(e => e?.type === i && e.id).map(e => e.id) : [],
  o = e => [...l(e?.content), ...l(e?.metaBlobs)],
  c = e => [...new Set((e || []).flatMap(e => e?.type === "tm_multi_responses" ? (e.responses || []).flatMap(e => c(e?.messages)) : [...o(e), ...l(e?.pluginResponse?.data?.cards), ...l(e?.pluginResponse?.files), ...a(getMessageText(e?.content)), ...a(e?.pluginResponse?.data)]))],
  handleMessagesGetAttachmentsByIDs = async ({
    messages,
    getAttachmentsByIDs
  }) => {
    if (!Array.isArray(messages)) return messages;
    let r = [...new Set(messages.flatMap(o))];
    if (!r.length) return messages;
    let a = new Map(((await getAttachmentsByIDs?.(r)) || []).filter(Boolean).map(e => [e.id, e])),
      n = Object.fromEntries(r.map(e => [e, a.get(e) || {
        type: "text",
        text: "[Attachment deleted]"
      }]));
    return messages.map(e => o(e).length ? {
      ...e,
      content: handleContentAttachments({
        content: e.content,
        attachments: n
      }),
      metaBlobs: handleContentAttachments({
        content: e.metaBlobs,
        attachments: n
      })
    } : e);
  };
const AttachmentReferenceResolver_L = e => ({
  type: i,
  id: e.id
});
export { a as X, AttachmentReferenceResolver_Y };
export { i as U, handleContentAttachments, AttachmentReferenceResolver_L, c as f, handleMessagesGetAttachmentsByIDs };
