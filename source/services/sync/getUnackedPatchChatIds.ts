export const getUnackedPatchChatIds = ({
  chatUploads,
  ackedChatIDs,
  retryChatIDs,
}: {
  chatUploads: any;
  ackedChatIDs: Set<string>;
  retryChatIDs: Set<string>;
}) =>
  chatUploads.uploads
    .filter(
      (upload: any) =>
        upload.patch && !ackedChatIDs.has(upload.chatID) && !retryChatIDs.has(upload.chatID),
    )
    .map((upload: any) => upload.chatID);
