import {
  ChatStorageSection5,
  getChatId,
  handleUploadsPatchesEnabled,
} from "../Session.jsx";
import { chatStorage } from "../ChatStorage.jsx";
import {
  appendRandomHexSuffix,
  MAX_PATCHES_PER_EPOCH,
  isRevisionDerivedFrom,
  MAX_DELTA_UPLOADS_BEFORE_FULL,
  buildChatPatch,
} from "../ChatStorage.jsx";
export const handleChatsEpoch = async ({ chats, epoch, resync }) => {
  let value = (0, ChatStorageSection5.O)(epoch);
  if (!value) {
    let mapped = chats.map((chat) => ({
      chat: chat,
      chatID: getChatId(chat),
      revision: null,
      patch: null,
      baseUploadsSinceFull: 0,
    }));
    return {
      uploads: mapped,
      patchesEnabled: value,
      requestFields: handleUploadsPatchesEnabled({
        uploads: mapped,
        patchesEnabled: value,
      }),
    };
  }
  let options = resync
      ? {}
      : await chatStorage.getSyncBases(chats.map(getChatId)).catch((error) => {
          console.error("Failed to read the chats sync bases", error);
          return {};
        }),
    count = 0,
    mapped2 = chats.map((chat2) => {
      let chatId = getChatId(chat2),
        option = options[chatId],
        appendRandomHexSuffixResult = appendRandomHexSuffix(epoch),
        value2 =
          count < MAX_PATCHES_PER_EPOCH
            ? (({ chat, base, epoch: epoch2, revision }) => {
                if (
                  !(
                    base &&
                    isRevisionDerivedFrom(base.revision, epoch2) &&
                    Array.isArray(base.messageHashes) &&
                    Number.isInteger(base.uploadsSinceFull) &&
                    base.uploadsSinceFull < MAX_DELTA_UPLOADS_BEFORE_FULL &&
                    Array.isArray(chat.messages)
                  )
                )
                  return null;
                try {
                  let { patch, messageHashes, patchSize, chatSize } =
                    buildChatPatch({
                      chat,
                      baseRevision: base.revision,
                      baseMessageHashes: base.messageHashes,
                      revision,
                    });
                  if (patchSize >= 0.5 * chatSize) return null;
                  return {
                    patch,
                    messageHashes,
                  };
                } catch (error) {
                  console.error(
                    "Failed to build a chat patch",
                    getChatId(chat),
                    error,
                  );
                  return null;
                }
              })({
                chat: chat2,
                base: option,
                epoch,
                revision: appendRandomHexSuffixResult,
              })
            : null;
      value2 && count++;
      return {
        chat: chat2,
        chatID: chatId,
        revision: appendRandomHexSuffixResult,
        patch: value2?.patch || null,
        messageHashes: value2?.messageHashes,
        baseUploadsSinceFull: value2 ? option.uploadsSinceFull : 0,
      };
    });
  return {
    uploads: mapped2,
    patchesEnabled: value,
    requestFields: handleUploadsPatchesEnabled({
      uploads: mapped2,
      patchesEnabled: value,
    }),
  };
};
