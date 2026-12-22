export const handleUploadsPatchesEnabled = ({ uploads, patchesEnabled }) =>
  patchesEnabled
    ? {
        chats: uploads
          .filter((upload) => !upload.patch)
          .map((upload) => upload.chat),
        chatPatches: uploads
          .filter((upload) => upload.patch)
          .map((upload) => upload.patch),
        chatRevisions: Object.fromEntries(
          uploads
            .filter((upload) => !upload.patch)
            .map((upload) => [upload.chatID, upload.revision]),
        ),
      }
    : {
        chats: uploads.map((upload) => upload.chat),
      };
