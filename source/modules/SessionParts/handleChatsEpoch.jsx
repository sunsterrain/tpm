import { ChatStorageSection5, N, handleUploadsPatchesEnabled, ChatStorageSection17 } from "../Session.jsx";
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
  let a = resync ? {} : await ChatStorageSection17.T.getSyncBases(chats.map(N)).catch(e => (console.error("Failed to read the chats sync bases", e), {})),
    o = 0,
    l = chats.map(e => {
      let s = N(e),
        r = a[s],
        n = (0, ChatStorageSection5.a)(epoch),
        l = o < ChatStorageSection5.P ? (({
          chat,
          base,
          epoch: s,
          revision
        }) => {
          if (!(base && (0, ChatStorageSection5.Y)(base.revision, s) && Array.isArray(base.messageHashes) && Number.isInteger(base.uploadsSinceFull) && base.uploadsSinceFull < ChatStorageSection5.$ && Array.isArray(chat.messages))) return null;
          try {
            let {
              patch,
              messageHashes,
              patchSize,
              chatSize
            } = (0, ChatStorageSection5.S)({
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
