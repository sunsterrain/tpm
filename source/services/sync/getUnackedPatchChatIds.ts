import type { Attachment } from "../../shared/types"; export const getUnackedPatchChatIds = ({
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
      (upload: Attachment) =>
        upload.patch && !ackedChatIDs.has(upload.chatID) && !retryChatIDs.has(upload.chatID),
    )
    .map((upload: Attachment) => upload.chatID);
