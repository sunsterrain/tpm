export const getChatModelIds = (filteredChat: any) =>
  filteredChat.selectedMultimodelIDs?.length > 1
    ? filteredChat.selectedMultimodelIDs
    : [filteredChat.model];
