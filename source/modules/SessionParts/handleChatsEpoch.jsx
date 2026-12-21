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
  let r = (0, ChatStorageSection5.O)(epoch);
  if (!r) {
    let t = chats.map((e) => ({
      chat: e,
      chatID: getChatId(e),
      revision: null,
      patch: null,
      baseUploadsSinceFull: 0,
    }));
    return {
      uploads: t,
      patchesEnabled: r,
      requestFields: handleUploadsPatchesEnabled({
        uploads: t,
        patchesEnabled: r,
      }),
    };
  }
  let a = resync
      ? {}
      : await chatStorage.getSyncBases(chats.map(getChatId)).catch((e) => {
          console.error("Failed to read the chats sync bases", e);
          return {};
        }),
    o = 0,
    l = chats.map((e) => {
      let s = getChatId(e),
        r = a[s],
        n = appendRandomHexSuffix(epoch),
        l =
          o < MAX_PATCHES_PER_EPOCH
            ? (({ chat, base, epoch: s, revision }) => {
                if (
                  !(
                    base &&
                    isRevisionDerivedFrom(base.revision, s) &&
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
                chat: e,
                base: r,
                epoch,
                revision: n,
              })
            : null;
      l && o++;
      return {
        chat: e,
        chatID: s,
        revision: n,
        patch: l?.patch || null,
        messageHashes: l?.messageHashes,
        baseUploadsSinceFull: l ? r.uploadsSinceFull : 0,
      };
    });
  return {
    uploads: l,
    patchesEnabled: r,
    requestFields: handleUploadsPatchesEnabled({
      uploads: l,
      patchesEnabled: r,
    }),
  };
};
