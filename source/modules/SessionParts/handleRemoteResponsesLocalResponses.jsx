import { handleRemoteMessagesLocalMessages } from "./handleRemoteMessagesLocalMessages.jsx";
export const handleRemoteResponsesLocalResponses = ({
  remoteResponses,
  localResponses,
  deletedMessageUUIDs,
  deletedResponseIDs,
}) => {
  let a = [...remoteResponses],
    n = Object.fromEntries(remoteResponses.map((e) => [e.id, e])),
    o = new Set(deletedResponseIDs),
    l = !1;
  for (let e of localResponses) {
    if (o.has(e.id)) continue;
    let t = n[e.id];
    if (t) {
      let { hasChanges, resolvedMessages } = handleRemoteMessagesLocalMessages({
          remoteMessages: t.messages || [],
          localMessages: e.messages || [],
          deletedMessageUUIDs,
          deletedResponseIDs,
        }),
        i =
          e.tokenUsage &&
          (!t.tokenUsage ||
            new Date(e.tokenUsage.recordedAt || 0) >
              new Date(t.tokenUsage.recordedAt || 0));
      if (hasChanges || i) {
        let t = a.findIndex((t) => t.id === e.id);
        -1 !== t &&
          (a[t] = {
            ...a[t],
            ...(i
              ? {
                  tokenUsage: e.tokenUsage,
                }
              : {}),
            messages: resolvedMessages,
          });
        l = !0;
      }
    } else {
      a.push(e);
      l = !0;
    }
  }
  return {
    hasChanges: l,
    resolvedResponses: a,
  };
};
