export const getUnackedPatchChatIds = ({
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
    .map((upload) => upload.chatID);
