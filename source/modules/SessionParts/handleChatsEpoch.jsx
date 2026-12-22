import { getChatId, handleUploadsPatchesEnabled } from "../Session.jsx";
import {
  chatStorage,
  isValidSyncEpoch,
  appendRandomHexSuffix,
  MAX_PATCHES_PER_EPOCH,
  isRevisionDerivedFrom,
  MAX_DELTA_UPLOADS_BEFORE_FULL,
  buildChatPatch,
} from "../ChatStorage.jsx";
const prepareChatUploads = async ({ chats, epoch, resync }) => {
  const patchesEnabled = isValidSyncEpoch(epoch);
  if (!patchesEnabled) {
    const mapped = chats.map((chat) => ({
      chat,
      chatID: getChatId(chat),
      revision: null,
      patch: null,
      baseUploadsSinceFull: 0,
    }));
    return {
      uploads: mapped,
      patchesEnabled,
      requestFields: handleUploadsPatchesEnabled({
        uploads: mapped,
        patchesEnabled,
      }),
    };
  }
  const options = resync
    ? {}
    : await chatStorage.getSyncBases(chats.map(getChatId)).catch((error) => {
        console.error("Failed to read the chats sync bases", error);
        return {};
      });
  let count = 0;
  const mapped = chats.map((chat) => {
    const chatId = getChatId(chat);
    const option = options[chatId];
    const appendRandomHexSuffixResult = appendRandomHexSuffix(epoch);
    const upload =
      count < MAX_PATCHES_PER_EPOCH
        ? (({ chat, base, epoch, revision }) => {
            if (
              !(
                base &&
                isRevisionDerivedFrom(base.revision, epoch) &&
                Array.isArray(base.messageHashes) &&
                Number.isInteger(base.uploadsSinceFull) &&
                base.uploadsSinceFull < MAX_DELTA_UPLOADS_BEFORE_FULL &&
                Array.isArray(chat.messages)
              )
            )
              return null;
            try {
              const { patch, messageHashes, patchSize, chatSize } =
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
            chat,
            base: option,
            epoch,
            revision: appendRandomHexSuffixResult,
          })
        : null;
    if (upload) {
      count++;
    }
    return {
      chat,
      chatID: chatId,
      revision: appendRandomHexSuffixResult,
      patch: upload?.patch || null,
      messageHashes: upload?.messageHashes,
      baseUploadsSinceFull: upload ? option.uploadsSinceFull : 0,
    };
  });
  return {
    uploads: mapped,
    patchesEnabled,
    requestFields: handleUploadsPatchesEnabled({
      uploads: mapped,
      patchesEnabled,
    }),
  };
};
export { prepareChatUploads };
