export const buildChatUploadFields = ({
  uploads,
  patchesEnabled,
}: {
  uploads: any;
  patchesEnabled: boolean;
}) =>
  patchesEnabled
    ? {
        chats: uploads.filter((upload: any) => !upload.patch).map((upload: any) => upload.chat),
        chatPatches: uploads
          .filter((upload: any) => upload.patch)
          .map((upload: any) => upload.patch),
        chatRevisions: Object.fromEntries(
          uploads
            .filter((upload: any) => !upload.patch)
            .map((upload: any) => [upload.chatID, upload.revision]),
        ),
      }
    : {
        chats: uploads.map((upload: any) => upload.chat),
      };
