import type { Chat } from "../../../shared/types";

export const getChatModelIds = (filteredChat: Chat) =>
  filteredChat.selectedMultimodelIDs?.length! > 1
    ? filteredChat.selectedMultimodelIDs
    : [filteredChat.model];
