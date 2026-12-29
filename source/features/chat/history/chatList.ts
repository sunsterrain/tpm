import type { Chat } from "../../../shared/types";
import type { Folder } from "../../../shared/types";
import type { ReactNode } from "react";
import { chatStorage } from "../../../services/storage/ChatStorage.ts";
import ExampleChatData from "./ExampleChatData.ts";

export function haveChatsChanged(items: any[], allChats: Chat[]) {
  if (items.length !== allChats.length) return true;
  if (items.length === 0) return false;
  const map = new Map<any, any>();
  for (const item of items) {
    if (!item || item.id == null || item.updatedAt == null) {
      console.warn("Malformed chat object detected in oldChats during comparison:", item);
      return true;
    } else map.set(item.id, item.updatedAt);
  }
  for (const chat of allChats) {
    if (!chat || chat.id == null || chat.updatedAt == null) {
      console.warn("Malformed chat object detected in newChats during comparison:", chat);
      return true;
    } else {
      const oldUpdatedAt = map.get(chat.id);
      if (oldUpdatedAt === undefined) return true;
      const timestamp = new Date(oldUpdatedAt).getTime();
      const time = new Date(chat.updatedAt).getTime();
      if (isNaN(timestamp) || isNaN(time)) {
        console.warn("Invalid Date format encountered during comparison:", {
          oldUpdatedAt,
          newUpdatedAt: chat.updatedAt,
        });
        if (String(oldUpdatedAt) !== String(chat.updatedAt)) return true;
      } else if (timestamp !== time) return true;
    }
  }
  return false;
}

export const countUserChats = async () =>
  (await chatStorage.getAllChatIDs()).filter(
    (chatID: string) => !ExampleChatData.chats.map((chat) => chat.chatID).includes(chatID),
  ).length;

export const buildFolderTree = (
  items: Folder[],
  { folderOpenState }: { folderOpenState?: any } = {},
) => {
  const options: Record<string, any> = {};
  items.forEach((item) => {
    options[item.id] = {
      ...item,
      children: [],
    };
  });
  const children: any[] = [];
  items.forEach((item) => {
    if (item.parentID && options[item.parentID]) {
      options[item.parentID].children.push(options[item.id]);
    } else {
      children.push(options[item.id]);
    }
  });
  const flattenFolders = (children: any[], depth = 0) => {
    let flattened: any[] = [];
    for (const item of children.sort((left, right) => (left.order || 0) - (right.order || 0))) {
      const folderWithDepth = {
        ...item,
        depth,
      };
      flattened.push(folderWithDepth);
      if (
        folderOpenState
          ? folderOpenState[item.id] && item.children.length > 0
          : item.children.length > 0
      ) {
        flattened = flattened.concat(flattenFolders(item.children, depth + 1));
      }
    }
    return flattened;
  };
  return flattenFolders(children);
};

export const parseChatHash = (url: string) => {
  try {
    const hash = new URL(url).hash;
    if (!hash.startsWith("#chat="))
      return {
        chatId: null,
        messageId: null,
      };
    const [text, queryPart] = hash.substring(1).split("&");
    const chatId = text.split("=")[1];
    const messageId = new URLSearchParams(queryPart).get("messageId");
    return {
      chatId,
      messageId,
    };
  } catch (error) {
    console.error("Error parsing URL:", error);
    return {
      chatId: null,
      messageId: null,
    };
  }
};

export const examplesFolderId = "fo-examples-default-bb07-4b85ea0ddad4";
export const DEFAULT_NUMBER_OF_MESSAGES_TO_LOAD = 200;
