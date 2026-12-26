import type { Chat } from "../../shared/types";

export const logResolvedChatConflict = async (remoteChat: Chat, localChat: Chat) => {
  console.debug("Chat conflict detected and resolved", remoteChat.id);
};
