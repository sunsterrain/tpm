import { ChatStorageSection5, N, handleUploadsPatchesEnabled } from "../Session.jsx";
import { T as ChatStorage_T } from "../ChatStorage.jsx";
import { ChatStorage_a, ChatStorage_P, ChatStorage_Y, ChatStorage_$, ChatStorage_S } from "../ChatStorage.jsx";
export const handleChatsEpoch = async ({
  chats,
  epoch,
  resync
}) => {
  let r = (0, ChatStorageSection5.O)(epoch);
  if (!r) {
    let t = chats.map(e => ({
      chat: e,
      chatID: N(e),
      revision: null,
      patch: null,
      baseUploadsSinceFull: 0
    }));
    return {
      uploads: t,
      patchesEnabled: r,
      requestFields: handleUploadsPatchesEnabled({
        uploads: t,
        patchesEnabled: r
      })
    };
  }
  let a = resync ? {} : await ChatStorage_T.getSyncBases(chats.map(N)).catch(e => (console.error("Failed to read the chats sync bases", e), {})),
    o = 0,
    l = chats.map(e => {
      let s = N(e),
        r = a[s],
        n = ChatStorage_a(epoch),
        l = o < ChatStorage_P ? (({
          chat,
          base,
          epoch: s,
          revision
        }) => {
          if (!(base && ChatStorage_Y(base.revision, s) && Array.isArray(base.messageHashes) && Number.isInteger(base.uploadsSinceFull) && base.uploadsSinceFull < ChatStorage_$ && Array.isArray(chat.messages))) return null;
          try {
            let {
              patch,
              messageHashes,
              patchSize,
              chatSize
            } = ChatStorage_S({
              chat,
              baseRevision: base.revision,
              baseMessageHashes: base.messageHashes,
              revision
            });
            if (patchSize >= 0.5 * chatSize) return null;
            return {
              patch,
              messageHashes
            };
          } catch (error) {
            return console.error("Failed to build a chat patch", N(chat), error), null;
          }
        })({
          chat: e,
          base: r,
          epoch,
          revision: n
        }) : null;
      return l && o++, {
        chat: e,
        chatID: s,
        revision: n,
        patch: l?.patch || null,
        messageHashes: l?.messageHashes,
        baseUploadsSinceFull: l ? r.uploadsSinceFull : 0
      };
    });
  return {
    uploads: l,
    patchesEnabled: r,
    requestFields: handleUploadsPatchesEnabled({
      uploads: l,
      patchesEnabled: r
    })
  };
};
