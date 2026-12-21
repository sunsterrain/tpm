import { handleRemoteResponsesLocalResponses } from "./handleRemoteResponsesLocalResponses.jsx";
export const handleRemoteMessagesLocalMessages = ({
  remoteMessages,
  localMessages,
  deletedMessageUUIDs = [],
  deletedResponseIDs = [],
}) => {
  let a = [...remoteMessages],
    n = ((e) => {
      let t = {},
        s = (e) => {
          for (let r of ((t[e.uuid] = e), e.threads || []))
            for (let e of r.messages) s(e);
        };
      for (let t of e) s(t);
      return t;
    })(remoteMessages),
    o = !1,
    l = new Set(deletedMessageUUIDs);
  for (let e of localMessages) {
    let t = n[e.uuid];
    if (!l.has(e.uuid)) {
      if (!t) {
        a.push(e);
        o = !0;
        continue;
      }
      if (t && "tm_multi_responses" === e.type) {
        let { hasChanges, resolvedResponses } =
          handleRemoteResponsesLocalResponses({
            remoteResponses: t.responses || [],
            localResponses: e.responses || [],
            deletedMessageUUIDs,
            deletedResponseIDs,
          });
        if (hasChanges) {
          let e = a.findIndex((e) => e.uuid === t.uuid);
          -1 !== e &&
            (a[e] = {
              ...a[e],
              responses: resolvedResponses,
            });
          o = !0;
        }
      }
    }
  }
  o && a.sort((e, t) => new Date(e?.createdAt) - new Date(t?.createdAt));
  return {
    hasChanges: o,
    resolvedMessages: a,
  };
};
