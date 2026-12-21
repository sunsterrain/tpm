export let getChatModelIds = (value) =>
  value.selectedMultimodelIDs?.length > 1
    ? value.selectedMultimodelIDs
    : [value.model];
