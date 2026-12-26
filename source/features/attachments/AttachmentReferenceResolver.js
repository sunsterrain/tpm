import {
  TM_ATTACHMENT_URL_PREFIX,
  TM_ATTACHMENT_HASH_PREFIX,
} from "../../shared/constants/ApplicationConstants.js";
import { getMessageText } from "../chat/conversation/messageText.js";

const createAttachmentURLPattern = () =>
  RegExp(
    `(?:${TM_ATTACHMENT_URL_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")}|${TM_ATTACHMENT_HASH_PREFIX.replace(/[.*+?^${}()|[\]\\/]/g, "\\$&")})([A-Za-z0-9_-]+)`,
    "g",
  );

export const extractAttachmentRefIds = (text) =>
  typeof text == "string"
    ? [...new Set([...text.matchAll(createAttachmentURLPattern())].map((item) => item[1]))]
    : [];

export const replaceAttachmentReferences = ({ html, urls }) =>
  typeof html == "string"
    ? html.replace(
        createAttachmentURLPattern(),
        (match, attachmentID) => urls?.[attachmentID] || match,
      )
    : html;

export const ATTACHMENT_REF_TYPE = "tm_attachment_ref";
function resolveAttachmentPart({ part, attachments }) {
  if (part?.type !== ATTACHMENT_REF_TYPE) return part;
  const attachment = attachments?.[part.id];
  if (!attachment) {
    return part;
  }
  if (typeof part.includeFullText == "boolean") {
    return {
      ...attachment,
      includeFullText: part.includeFullText,
    };
  }
  return attachment;
}

export const resolveContentAttachments = ({ content, attachments }) =>
  Array.isArray(content)
    ? content
        .map((part) =>
          resolveAttachmentPart({
            part,
            attachments,
          }),
        )
        .filter(Boolean)
    : content;

const getIds = (idList) =>
  Array.isArray(idList)
    ? idList.filter((item) => item?.type === ATTACHMENT_REF_TYPE && item.id).map((item) => item.id)
    : [];

const getMessageAttachmentRefs = (message) => [
  ...getIds(message?.content),
  ...getIds(message?.metaBlobs),
];

export const collectReferencedAttachmentIds = (messages) => [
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

export const resolveMessageAttachments = async ({ messages, getAttachmentsByIDs }) => {
  if (!Array.isArray(messages)) return messages;
  const attachmentRefs = [...new Set(messages.flatMap(getMessageAttachmentRefs))];
  if (!attachmentRefs.length) return messages;
  const attachmentsByID = new Map(
    ((await getAttachmentsByIDs?.(attachmentRefs)) || [])
      .filter(Boolean)
      .map((item) => [item.id, item]),
  );
  const attachments = Object.fromEntries(
    attachmentRefs.map((item) => [
      item,
      attachmentsByID.get(item) || {
        type: "text",
        text: "[Attachment deleted]",
      },
    ]),
  );
  return messages.map((message) =>
    getMessageAttachmentRefs(message).length
      ? {
          ...message,
          content: resolveContentAttachments({
            content: message.content,
            attachments,
          }),
          metaBlobs: resolveContentAttachments({
            content: message.metaBlobs,
            attachments,
          }),
        }
      : message,
  );
};

export const toAttachmentReference = (messageBlock) => ({
  type: ATTACHMENT_REF_TYPE,
  id: messageBlock.id,
});
