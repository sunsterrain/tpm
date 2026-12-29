import type { Chat } from "../../shared/types";

export const buildChatUploadFields = ({
  uploads,
  patchesEnabled,
}: {
  uploads:
    | { chat: Chat; chatID: string; revision: null; patch: null; baseUploadsSinceFull: number }[]
    | Record<string, any>[];
  patchesEnabled: boolean;
}) =>
  patchesEnabled
    ? {
        chats: uploads.filter((upload) => !upload.patch).map((upload) => upload.chat),
        chatPatches: uploads.filter((upload) => upload.patch).map((upload) => upload.patch),
        chatRevisions: Object.fromEntries(
          uploads
            .filter((upload) => !upload.patch)
            .map((upload) => [upload.chatID, upload.revision]),
        ),
      }
    : {
        chats: uploads.map((upload) => upload.chat),
      };
