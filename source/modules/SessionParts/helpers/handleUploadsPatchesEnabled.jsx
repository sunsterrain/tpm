export let handleUploadsPatchesEnabled = ({ uploads, patchesEnabled }) =>
  patchesEnabled
    ? {
        chats: uploads
          .filter((upload) => !upload.patch)
          .map((item) => item.chat),
        chatPatches: uploads
          .filter((upload) => upload.patch)
          .map((item) => item.patch),
        chatRevisions: Object.fromEntries(
          uploads
            .filter((upload) => !upload.patch)
            .map((item) => [item.chatID, item.revision]),
        ),
      }
    : {
        chats: uploads.map((upload) => upload.chat),
      };
