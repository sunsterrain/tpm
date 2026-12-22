import {
  TM_ATTACHMENT_URL_PREFIX,
  TM_ATTACHMENT_HASH_PREFIX,
} from "../state/ApplicationConstants.jsx";
import { getMessageText } from "../ChatUtilities.jsx";
let callback = () =>
    RegExp(
      `(?:${TM_ATTACHMENT_URL_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${TM_ATTACHMENT_HASH_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`,
      "g",
    ),
  extractAttachmentRefIds = (text) =>
    typeof text == "string"
      ? [...new Set([...text.matchAll(callback())].map((item) => item[1]))]
      : [];
const replaceAttachmentReferences = ({ html, urls }) =>
  typeof html == "string"
    ? html.replace(callback(), (value, value2) => urls?.[value2] || value)
    : html;
let ATTACHMENT_REF_TYPE = "tm_attachment_ref",
  handleContentAttachments = ({ content, attachments }) =>
    Array.isArray(content)
      ? content
          .map((item) =>
            (({ part, attachments: attachments2 }) => {
              if (part?.type !== ATTACHMENT_REF_TYPE) return part;
              let attachments2Entry = attachments2?.[part.id];
              return attachments2Entry
                ? typeof part.includeFullText == "boolean"
                  ? {
                      ...attachments2Entry,
                      includeFullText: part.includeFullText,
                    }
                  : attachments2Entry
                : part;
            })({
              part: item,
              attachments,
            }),
          )
          .filter(Boolean)
      : content,
  callback2 = (value) =>
    Array.isArray(value)
      ? value
          .filter((item) => item?.type === ATTACHMENT_REF_TYPE && item.id)
          .map((item) => item.id)
      : [],
  callback3 = (value) => [
    ...callback2(value?.content),
    ...callback2(value?.metaBlobs),
  ],
  collectReferencedAttachmentIds = (value) => [
    ...new Set(
      (value || []).flatMap((item) =>
        item?.type === "tm_multi_responses"
          ? (item.responses || []).flatMap((item2) =>
              collectReferencedAttachmentIds(item2?.messages),
            )
          : [
              ...callback3(item),
              ...callback2(item?.pluginResponse?.data?.cards),
              ...callback2(item?.pluginResponse?.files),
              ...extractAttachmentRefIds(getMessageText(item?.content)),
              ...extractAttachmentRefIds(item?.pluginResponse?.data),
            ],
      ),
    ),
  ],
  handleMessagesGetAttachmentsByIDs = async ({
    messages,
    getAttachmentsByIDs,
  }) => {
    if (!Array.isArray(messages)) return messages;
    let items = [...new Set(messages.flatMap(callback3))];
    if (!items.length) return messages;
    let map = new Map(
        ((await getAttachmentsByIDs?.(items)) || [])
          .filter(Boolean)
          .map((item) => [item.id, item]),
      ),
      value = Object.fromEntries(
        items.map((item) => [
          item,
          map.get(item) || {
            type: "text",
            text: "[Attachment deleted]",
          },
        ]),
      );
    return messages.map((message) =>
      callback3(message).length
        ? {
            ...message,
            content: handleContentAttachments({
              content: message.content,
              attachments: value,
            }),
            metaBlobs: handleContentAttachments({
              content: message.metaBlobs,
              attachments: value,
            }),
          }
        : message,
    );
  };
const toAttachmentReference = (value) => ({
  type: ATTACHMENT_REF_TYPE,
  id: value.id,
});
export { extractAttachmentRefIds, replaceAttachmentReferences };
export {
  ATTACHMENT_REF_TYPE,
  handleContentAttachments,
  toAttachmentReference,
  collectReferencedAttachmentIds,
  handleMessagesGetAttachmentsByIDs,
};
