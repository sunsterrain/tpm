import type {
  Attachment,
  Chat,
  ContentPart,
  Message,
  MessageThread,
  ModelBranch,
} from "../../shared/types";
import * as Lodash from "lodash";
import { getMessageText } from "../../features/chat/conversation/messageText.ts";

/** The parts of a chat that hold its files; also given for chats that are not saved yet. */
type ChatContent = Partial<Pick<Chat, "messages" | "attachmentRegistry" | "chatID">>;

export const BLOCK_SOURCE = {
  USER_UPLOAD: "user_upload",
  PLUGIN_OUTPUT: "plugin_output",
  ASSISTANT_OUTPUT: "assistant_output",
  INTERNAL: "internal",
};

export const createSearchRegex = (text: string) =>
  RegExp(`(${Lodash.default.escapeRegExp(text.trim())})`, "iu");

export const matchesPattern = (chatTitle: string, searchRegex: RegExp) =>
  chatTitle.search(searchRegex) !== -1;

/** The message plus every model branch in it. */
const withResponseMessages = (message: Message) => [
  message,
  ...(message?.responses || []).flatMap((response: ModelBranch) => response?.messages || []),
];

export const joinMessageTexts = (items: Array<Message | undefined>) =>
  items
    .map((item) => getMessageText(item?.content))
    .filter(Boolean)
    .join("\n");

const getFullMessageText = (message: Message) =>
  message?.responses
    ? joinMessageTexts(withResponseMessages(message))
    : getMessageText(message?.content);

export const findMatchingMessageIndex = (items: Message[], searchRegex: RegExp) =>
  items.findIndex((item) => matchesPattern(getFullMessageText(item), searchRegex));

const getExcerptAroundMatch = (messageText: string, searchRegex: RegExp) => {
  const matchIndex = messageText.search(searchRegex);
  const excerptStart = Math.max(0, matchIndex - 10);
  const excerptEnd = Math.min(messageText.length, matchIndex + 100);
  const prefix = excerptStart > 0 ? "..." : "";
  const suffix = excerptEnd < messageText.length ? "..." : "";
  return prefix + messageText.substring(excerptStart, excerptEnd) + suffix;
};

function getAttachmentNames(matchedChat: Chat): string[] {
  const visibleAttachments: Array<Attachment | ContentPart> = Object.values(
    matchedChat.attachmentRegistry || {},
  ).filter((attachmentRegistry) => attachmentRegistry?.source?.kind !== BLOCK_SOURCE.INTERNAL);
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
 *
 */
export const getChatSearchMatch = (chat: Chat, searchRegex: RegExp) => {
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
 *
 */
/** One message with its place in the chat (threads and responses included). */
export interface MessageEntry {
  message: Message;
  parentArray: Message[];
  path: (string | number)[];
  history?: Message[];
}

export const listMessageEntries = (
  chat?: ChatContent | null,
  { includeHistory = false }: { includeHistory?: boolean } = {},
) => {
  if (!chat?.messages?.length) return [];
  const entries: MessageEntry[] = [];
  const visit = (
    messages: Message[],
    parentPath: (string | number)[] | string[],
    parentArray: Message[],
    history: Message[],
  ) => {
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
        message.threads.forEach((thread: MessageThread, index: number) => {
          if (Array.isArray(thread.messages)) {
            visit(
              thread.messages,
              [...path, "threads", index, "messages"],
              thread.messages,
              historyUpToHere!,
            );
          }
        });
      }
      if (Array.isArray(message.responses)) {
        const historyBefore = includeHistory
          ? [...history, ...messages.slice(0, index)]
          : undefined;
        message.responses.forEach((response: ModelBranch, index: number) => {
          if (Array.isArray(response.messages)) {
            visit(
              response.messages,
              [...path, "responses", index, "messages"],
              response.messages,
              historyBefore!,
            );
          }
        });
      }
    }
  };
  visit(chat.messages, ["messages"], chat.messages, []);
  return entries;
};

export const listRegistryAttachments = (chat?: ChatContent | null) =>
  Object.entries(chat?.attachmentRegistry || {}).map(([key, attachmentRegistryEntry]) => ({
    attachment: attachmentRegistryEntry,
    path: ["attachmentRegistry", key],
  }));

/** Every file of the chat that is kept in browser storage. */
export const collectLocalBlobAttachments = (chat: ChatContent) => {
  const messageEntries = listMessageEntries(chat);
  const localBlobAttachments: any[] = [];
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
      message.content.forEach((item: any, index: number) => {
        if (item.metadata?.localBlobID) {
          const blobReference: any = {
            localBlobID: item.metadata.localBlobID,
            metadata: item.metadata,
            path: [...path, "content", index],
            messageUUID: message.uuid,
          };
          if (message.role === "tool" && Array.isArray(message.pluginResponse?.data?.content)) {
            const pluginResponseDataContentIndex = message.pluginResponse.data.content.findIndex(
              (contentPart: ContentPart) =>
                contentPart.metadata?.localBlobID === item.metadata.localBlobID,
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
      message.metaBlobs.forEach((metaBlob: ContentPart, index: number) => {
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
      message.pluginResponse.data.cards.forEach((card: any, index: number) => {
        if (card.metadata?.localBlobID) {
          localBlobAttachments.push({
            localBlobID: card.metadata.localBlobID,
            path: [...path, "pluginResponse", "data", "cards", index],
          });
        }
      });
    }
    if (Array.isArray(message.threads)) {
      message.threads.forEach((thread: MessageThread, index: number) => {
        if (Array.isArray(thread.userMessageContent)) {
          thread.userMessageContent.forEach((item, partIndex: number) => {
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
