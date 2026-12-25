export const getChatModelIds = (filteredChat) =>
  filteredChat.selectedMultimodelIDs?.length > 1
    ? filteredChat.selectedMultimodelIDs
    : [filteredChat.model];
