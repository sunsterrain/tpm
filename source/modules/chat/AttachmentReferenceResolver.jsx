import { ApplicationConstantsApi as ApplicationConstantsApiImport } from "../state/ApplicationConstants.jsx";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
let AttachmentReferenceResolverSection1;
let AttachmentReferenceResolverApi;
var ApplicationConstantsApi = ApplicationConstantsApiImport;
let r = () => RegExp(`(?:${ApplicationConstantsApi.N.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${ApplicationConstantsApi.L.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`, "g"),
  a = e => "string" == typeof e ? [...new Set([...e.matchAll(r())].map(e => e[1]))] : [];
AttachmentReferenceResolverSection1 = {
  X: a,
  Y: ({
    html,
    urls
  }) => "string" == typeof html ? html.replace(r(), (e, r) => urls?.[r] || e) : html
};
var ChatUtilitiesApi = ChatUtilitiesApiImport;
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
  c = e => [...new Set((e || []).flatMap(e => e?.type === "tm_multi_responses" ? (e.responses || []).flatMap(e => c(e?.messages)) : [...o(e), ...l(e?.pluginResponse?.data?.cards), ...l(e?.pluginResponse?.files), ...a((0, ChatUtilitiesApi.getMessageText)(e?.content)), ...a(e?.pluginResponse?.data)]))],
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
AttachmentReferenceResolverApi = {
  U: i,
  L: e => ({
    type: i,
    id: e.id
  }),
  f: c,
  I: handleContentAttachments,
  s: handleMessagesGetAttachmentsByIDs
};
export { AttachmentReferenceResolverApi, AttachmentReferenceResolverSection1 };
