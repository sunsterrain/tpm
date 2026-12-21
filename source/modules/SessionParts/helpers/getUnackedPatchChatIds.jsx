export let getUnackedPatchChatIds = ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
}) =>
  chatUploads.uploads
    .filter(
      (upload) =>
        upload.patch &&
        !ackedChatIDs.has(upload.chatID) &&
        !retryChatIDs.has(upload.chatID),
    )
    .map((item) => item.chatID);
