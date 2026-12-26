// @ts-check
/** @typedef {import("../../shared/types").Attachment} Attachment */
/** @typedef {import("../../shared/types").Chat} Chat */
/** @typedef {import("../../shared/types").ContentPart} ContentPart */
/** @typedef {import("../../shared/types").Message} Message */

import * as Lodash from "lodash";
import { getMessageText } from "../../features/chat/conversation/messageText.js";

export const BLOCK_SOURCE = {
  USER_UPLOAD: "user_upload",
  PLUGIN_OUTPUT: "plugin_output",
  ASSISTANT_OUTPUT: "assistant_output",
  INTERNAL: "internal",
};

/** @param {string} text */
export const createSearchRegex = (text) =>
  RegExp(`(${Lodash.default.escapeRegExp(text.trim())})`, "iu");

/** @param {string} chatTitle @param {RegExp} searchRegex */
export const matchesPattern = (chatTitle, searchRegex) => chatTitle.search(searchRegex) !== -1;

/** The message plus every model branch in it. @param {Message} [message] @returns {Array<Message | undefined>} */
const withResponseMessages = (message) => [
  message,
  ...(message?.responses || []).flatMap((response) => response?.messages || []),
];

/** @param {Array<Message | undefined>} items */
export const joinMessageTexts = (items) =>
  items
    .map((item) => getMessageText(item?.content))
    .filter(Boolean)
    .join("\n");

/** @param {Message} [message] */
const getFullMessageText = (message) =>
  message?.responses
    ? joinMessageTexts(withResponseMessages(message))
    : getMessageText(message?.content);

/** @param {Message[]} items @param {RegExp} searchRegex */
export const findMatchingMessageIndex = (items, searchRegex) =>
  items.findIndex((item) => matchesPattern(getFullMessageText(item), searchRegex));

/** @param {string} messageText @param {RegExp} searchRegex */
const getExcerptAroundMatch = (messageText, searchRegex) => {
  const matchIndex = messageText.search(searchRegex);
  const excerptStart = Math.max(0, matchIndex - 10);
  const excerptEnd = Math.min(messageText.length, matchIndex + 100);
  const prefix = excerptStart > 0 ? "..." : "";
  const suffix = excerptEnd < messageText.length ? "..." : "";
  return prefix + messageText.substring(excerptStart, excerptEnd) + suffix;
};

/** @param {Chat} matchedChat @returns {string[]} */
function getAttachmentNames(matchedChat) {
  /** @type {Array<Attachment | ContentPart>} */
  const visibleAttachments = Object.values(matchedChat.attachmentRegistry || {}).filter(
    (attachmentRegistry) => attachmentRegistry?.source?.kind !== BLOCK_SOURCE.INTERNAL,
  );
  for (const message of matchedChat.messages || []) {
    for (const branchMessage of withResponseMessages(message)) {
      if (Array.isArray(branchMessage?.content)) {
        visibleAttachments.push(...branchMessage.content);
      }
    }
  }
  return visibleAttachments.map((item) => item?.metadata?.name).flatMap((name) => name || []);
}

/**
 * Where a chat matches a search: its title, and an excerpt of the first matching message or attachment name.
 * @param {Chat} chat
 * @param {RegExp} searchRegex
 */
export const getChatSearchMatch = (chat, searchRegex) => {
  const chatTitle = chat.chatTitle || "";
  const titleMatches = matchesPattern(chatTitle, searchRegex);
  const messages = chat.messages || [];
  const matchingMessageIndex = findMatchingMessageIndex(messages, searchRegex);
  const messageText =
    matchingMessageIndex === -1
      ? getAttachmentNames(chat).find((item) => matchesPattern(item, searchRegex))
      : getFullMessageText(messages[matchingMessageIndex]);
  return titleMatches || messageText !== undefined
    ? {
        title: titleMatches ? chatTitle : undefined,
        preview:
          messageText === undefined ? undefined : getExcerptAroundMatch(messageText, searchRegex),
      }
    : null;
};

/**
 * Every message in the chat, including those inside threads and model branches, with its path from the chat.
 * @param {Chat | null} [chat]
 * @param {{ includeHistory?: boolean }} [options]
 */
export const listMessageEntries = (chat, { includeHistory = false } = {}) => {
  if (!chat?.messages?.length) return [];
  const entries = [];
  const visit = (messages, parentPath, parentArray, history) => {
    for (let index = 0; index < messages.length; index++) {
      const message = messages[index];
      if (!message) continue;
      const path = [...parentPath, index];
      const historyUpToHere = includeHistory
        ? [...history, ...messages.slice(0, index + 1)]
        : undefined;
      entries.push({
        message,
        parentArray,
        path,
        ...(includeHistory && {
          history: historyUpToHere,
        }),
      });
      if (Array.isArray(message.threads)) {
        message.threads.forEach((thread, index) => {
          if (Array.isArray(thread.messages)) {
            visit(
              thread.messages,
              [...path, "threads", index, "messages"],
              thread.messages,
              historyUpToHere,
            );
          }
        });
      }
      if (Array.isArray(message.responses)) {
        const historyBefore = includeHistory
          ? [...history, ...messages.slice(0, index)]
          : undefined;
        message.responses.forEach((response, index) => {
          if (Array.isArray(response.messages)) {
            visit(
              response.messages,
              [...path, "responses", index, "messages"],
              response.messages,
              historyBefore,
            );
          }
        });
      }
    }
  };
  visit(chat.messages, ["messages"], chat.messages, []);
  return entries;
};

/** @param {Chat | null} [chat] */
export const listRegistryAttachments = (chat) =>
  Object.entries(chat?.attachmentRegistry || {}).map(([key, attachmentRegistryEntry]) => ({
    attachment: attachmentRegistryEntry,
    path: ["attachmentRegistry", key],
  }));

/** Every file of the chat that is kept in browser storage. @param {Chat} chat */
export const collectLocalBlobAttachments = (chat) => {
  const messageEntries = listMessageEntries(chat);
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
  messageEntries.forEach(({ message, path }) => {
    if (Array.isArray(message.content)) {
      message.content.forEach((item, index) => {
        if (item.metadata?.localBlobID) {
          const blobReference = {
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          };
          if (message.role === "tool" && Array.isArray(message.pluginResponse?.data?.content)) {
            const pluginResponseDataContentIndex = message.pluginResponse.data.content.findIndex(
              (contentPart) => contentPart.metadata?.localBlobID === item.metadata.localBlobID,
            );
            if (pluginResponseDataContentIndex !== -1) {
              blobReference.duplicateBlobPath = [
                ...path,
                "pluginResponse",
                "data",
                "content",
                pluginResponseDataContentIndex,
              ];
            }
          }
          localBlobAttachments.push(blobReference);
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
                path: [...path, "threads", index, "userMessageContent", partIndex],
              });
            }
          });
        }
      });
    }
  });
  return localBlobAttachments;
};
