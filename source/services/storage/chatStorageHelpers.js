import * as Lodash from "lodash";
import { getMessageText } from "../../features/chat/conversation/messageText.js";
import { ChatStorageView } from "./ChatStorageElements.jsx";

export const BLOCK_SOURCE = {
  USER_UPLOAD: "user_upload",
  PLUGIN_OUTPUT: "plugin_output",
  ASSISTANT_OUTPUT: "assistant_output",
  INTERNAL: "internal",
};

export const createSearchRegex = (text) =>
  RegExp(`(${Lodash.default.escapeRegExp(text.trim())})`, "iu");

export const matchesPattern = (chatTitle, searchRegex) =>
  chatTitle.search(searchRegex) !== -1;

const withResponseMessages = (message) => [
  message,
  ...(message?.responses || []).flatMap((response) => response?.messages || []),
];

export const joinMessageTexts = (items) =>
  items
    .map((item) => getMessageText(item?.content))
    .filter(Boolean)
    .join("\n");

const getMessageText2 = (message) =>
  message?.responses
    ? joinMessageTexts(withResponseMessages(message))
    : getMessageText(message?.content);

export const handleFindIndex = (items, searchRegex) =>
  items.findIndex((item) => matchesPattern(getMessageText2(item), searchRegex));

const getExcerptAroundMatch = (messageText, searchRegex) => {
  const matchIndex = messageText.search(searchRegex);
  const excerptStart = Math.max(0, matchIndex - 10);
  const excerptEnd = Math.min(messageText.length, matchIndex + 100);
  const prefix = excerptStart > 0 ? "..." : "";
  const suffix = excerptEnd < messageText.length ? "..." : "";
  return prefix + messageText.substring(excerptStart, excerptEnd) + suffix;
};

function getAttachmentNames(matchedChat) {
  const filtered = Object.values(matchedChat.attachmentRegistry || {}).filter(
    (attachmentRegistry) =>
      attachmentRegistry?.source?.kind !== BLOCK_SOURCE.INTERNAL,
  );
  for (const message of matchedChat.messages || []) {
    for (const message2 of withResponseMessages(message)) {
      if (Array.isArray(message2?.content)) {
        filtered.push(...message2.content);
      }
    }
  }
  return filtered.map((item) => item?.metadata?.name).filter(Boolean);
}

export const getChatSearchMatch = (chat, searchRegex) => {
  const chatTitle = chat.chatTitle || "";
  const matchesPatternResult = matchesPattern(chatTitle, searchRegex);
  const messages = chat.messages || [];
  const callback5Result = handleFindIndex(messages, searchRegex);
  const messageText =
    callback5Result === -1
      ? getAttachmentNames(chat).find((item) =>
          matchesPattern(item, searchRegex),
        )
      : getMessageText2(messages[callback5Result]);
  return matchesPatternResult || messageText !== undefined
    ? {
        title: matchesPatternResult
          ? ChatStorageView(chatTitle, searchRegex)
          : undefined,
        preview:
          messageText === undefined
            ? undefined
            : ChatStorageView(
                getExcerptAroundMatch(messageText, searchRegex),
                searchRegex,
              ),
      }
    : null;
};

export const listMessageEntries = (chat, { includeHistory = false } = {}) => {
  if (!chat?.messages?.length) return [];
  const items = [];
  const listMessageEntries = (messages, parentPath, parentArray, history) => {
    for (let index = 0; index < messages.length; index++) {
      const message = messages[index];
      if (!message) continue;
      const path = [...parentPath, index];
      const history2 = includeHistory
        ? [...history, ...messages.slice(0, index + 1)]
        : undefined;
      items.push({
        message,
        parentArray,
        path,
        ...(includeHistory && {
          history: history2,
        }),
      });
      if (Array.isArray(message.threads)) {
        message.threads.forEach((thread, index) => {
          if (Array.isArray(thread.messages)) {
            listMessageEntries(
              thread.messages,
              [...path, "threads", index, "messages"],
              thread.messages,
              history2,
            );
          }
        });
      }
      if (Array.isArray(message.responses)) {
        const history2 = includeHistory
          ? [...history, ...messages.slice(0, index)]
          : undefined;
        message.responses.forEach((response, index) => {
          if (Array.isArray(response.messages)) {
            listMessageEntries(
              response.messages,
              [...path, "responses", index, "messages"],
              response.messages,
              history2,
            );
          }
        });
      }
    }
  };
  listMessageEntries(chat.messages, ["messages"], chat.messages, []);
  return items;
};

export const listRegistryAttachments = (chat) =>
  Object.entries(chat?.attachmentRegistry || {}).map(
    ([key, attachmentRegistryEntry]) => ({
      attachment: attachmentRegistryEntry,
      path: ["attachmentRegistry", key],
    }),
  );

export const collectLocalBlobAttachments = (chat) => {
  const items = listMessageEntries(chat);
  const localBlobAttachments = [];
  listRegistryAttachments(chat).forEach(({ attachment, path }) => {
    if (attachment?.metadata?.localBlobID) {
      localBlobAttachments.push({
        localBlobID: attachment.metadata.localBlobID,
        metadata: attachment.metadata,
        path,
      });
    }
  });
  items.forEach(({ message, path }) => {
    if (Array.isArray(message.content)) {
      message.content.forEach((item, index) => {
        if (item.metadata?.localBlobID) {
          const options = {
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          };
          if (
            message.role === "tool" &&
            Array.isArray(message.pluginResponse?.data?.content)
          ) {
            const pluginResponseDataContentIndex =
              message.pluginResponse.data.content.findIndex(
                (contentPart) =>
                  contentPart.metadata?.localBlobID ===
                  item.metadata.localBlobID,
              );
            if (pluginResponseDataContentIndex !== -1) {
              options.duplicateBlobPath = [
                ...path,
                "pluginResponse",
                "data",
                "content",
                pluginResponseDataContentIndex,
              ];
            }
          }
          localBlobAttachments.push(options);
        }
      });
    }
    if (Array.isArray(message.metaBlobs)) {
      message.metaBlobs.forEach((metaBlob, index) => {
        if (metaBlob.metadata?.localBlobID) {
          localBlobAttachments.push({
            localBlobID: metaBlob.metadata.localBlobID,
            metadata: metaBlob.metadata,
            path: [...path, "metaBlobs", index],
            messageUUID: message.uuid,
          });
        }
      });
    }
    if (Array.isArray(message.pluginResponse?.data?.cards)) {
      message.pluginResponse.data.cards.forEach((card, index) => {
        if (card.metadata?.localBlobID) {
          localBlobAttachments.push({
            localBlobID: card.metadata.localBlobID,
            path: [...path, "pluginResponse", "data", "cards", index],
          });
        }
      });
    }
    if (Array.isArray(message.threads)) {
      message.threads.forEach((thread, index) => {
        if (Array.isArray(thread.userMessageContent)) {
          thread.userMessageContent.forEach((item, partIndex) => {
            if (item.metadata?.localBlobID) {
              localBlobAttachments.push({
                localBlobID: item.metadata.localBlobID,
                metadata: item.metadata,
                path: [
                  ...path,
                  "threads",
                  index,
                  "userMessageContent",
                  partIndex,
                ],
              });
            }
          });
        }
      });
    }
  });
  return localBlobAttachments;
};
