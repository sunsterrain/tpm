import type { Chat } from "../../shared/types";

export const getChatId = (chat: Chat) => chat.chatID || chat.id;
