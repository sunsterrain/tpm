import {
  TM_ATTACHMENT_URL_PREFIX,
  TM_ATTACHMENT_HASH_PREFIX,
} from "../state/ApplicationConstants.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
const handleRegExp = () =>
  RegExp(
    `(?:${TM_ATTACHMENT_URL_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${TM_ATTACHMENT_HASH_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`,
    "g",
  );
const extractAttachmentRefIds = (text) =>
  typeof text == "string"
    ? [...new Set([...text.matchAll(handleRegExp())].map((item) => item[1]))]
    : [];
const replaceAttachmentReferences = ({ html, urls }) =>
  typeof html == "string"
    ? html.replace(
        handleRegExp(),
        (match, attachmentID) => urls?.[attachmentID] || match,
      )
    : html;
const ATTACHMENT_REF_TYPE = "tm_attachment_ref";
const handleContentAttachments = ({ content, attachments }) =>
  Array.isArray(content)
    ? content
        .map((item) =>
          (({ part, attachments }) => {
            if (part?.type !== ATTACHMENT_REF_TYPE) return part;
            const attachments2Entry = attachments?.[part.id];
            if (!attachments2Entry) {
              return part;
            }
            if (typeof part.includeFullText == "boolean") {
              return {
                ...attachments2Entry,
                includeFullText: part.includeFullText,
              };
            }
            return attachments2Entry;
          })({
            part: item,
            attachments,
          }),
        )
        .filter(Boolean)
    : content;
const getIds = (idList) =>
  Array.isArray(idList)
    ? idList
        .filter((item) => item?.type === ATTACHMENT_REF_TYPE && item.id)
        .map((item) => item.id)
    : [];
const getMessageAttachmentRefs = (message) => [
  ...getIds(message?.content),
  ...getIds(message?.metaBlobs),
];
const collectReferencedAttachmentIds = (messages) => [
  ...new Set(
    (messages || []).flatMap((message) =>
      message?.type === "tm_multi_responses"
        ? (message.responses || []).flatMap((response) =>
            collectReferencedAttachmentIds(response?.messages),
          )
        : [
            ...getMessageAttachmentRefs(message),
            ...getIds(message?.pluginResponse?.data?.cards),
            ...getIds(message?.pluginResponse?.files),
            ...extractAttachmentRefIds(getMessageText(message?.content)),
            ...extractAttachmentRefIds(message?.pluginResponse?.data),
          ],
    ),
  ),
];
const handleMessagesGetAttachmentsByIDs = async ({
  messages,
  getAttachmentsByIDs,
}) => {
  if (!Array.isArray(messages)) return messages;
  const items = [...new Set(messages.flatMap(getMessageAttachmentRefs))];
  if (!items.length) return messages;
  const map = new Map(
    ((await getAttachmentsByIDs?.(items)) || [])
      .filter(Boolean)
      .map((item) => [item.id, item]),
  );
  const attachments = Object.fromEntries(
    items.map((item) => [
      item,
      map.get(item) || {
        type: "text",
        text: "[Attachment deleted]",
      },
    ]),
  );
  return messages.map((message) =>
    getMessageAttachmentRefs(message).length
      ? {
          ...message,
          content: handleContentAttachments({
            content: message.content,
            attachments,
          }),
          metaBlobs: handleContentAttachments({
            content: message.metaBlobs,
            attachments,
          }),
        }
      : message,
  );
};
const toAttachmentReference = (messageBlock) => ({
  type: ATTACHMENT_REF_TYPE,
  id: messageBlock.id,
});
export { extractAttachmentRefIds, replaceAttachmentReferences };
export {
  ATTACHMENT_REF_TYPE,
  handleContentAttachments,
  toAttachmentReference,
  collectReferencedAttachmentIds,
  handleMessagesGetAttachmentsByIDs,
};
