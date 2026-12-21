import { handleRemoteMessagesLocalMessages } from "./handleRemoteMessagesLocalMessages.jsx";
export const handleRemoteResponsesLocalResponses = ({
  remoteResponses,
  localResponses,
  deletedMessageUUIDs,
  deletedResponseIDs,
}) => {
  let items = [...remoteResponses],
    value = Object.fromEntries(
      remoteResponses.map((remoteResponse) => [
        remoteResponse.id,
        remoteResponse,
      ]),
    ),
    set = new Set(deletedResponseIDs),
    isMissing = !1;
  for (let localResponse of localResponses) {
    if (set.has(localResponse.id)) continue;
    let valueEntry = value[localResponse.id];
    if (valueEntry) {
      let { hasChanges, resolvedMessages } = handleRemoteMessagesLocalMessages({
          remoteMessages: valueEntry.messages || [],
          localMessages: localResponse.messages || [],
          deletedMessageUUIDs,
          deletedResponseIDs,
        }),
        tokenUsage =
          localResponse.tokenUsage &&
          (!valueEntry.tokenUsage ||
            new Date(localResponse.tokenUsage.recordedAt || 0) >
              new Date(valueEntry.tokenUsage.recordedAt || 0));
      if (hasChanges || tokenUsage) {
        let index = items.findIndex((item) => item.id === localResponse.id);
        -1 !== index &&
          (items[index] = {
            ...items[index],
            ...(tokenUsage
              ? {
                  tokenUsage: localResponse.tokenUsage,
                }
              : {}),
            messages: resolvedMessages,
          });
        isMissing = !0;
      }
    } else {
      items.push(localResponse);
      isMissing = !0;
    }
  }
  return {
    hasChanges: isMissing,
    resolvedResponses: items,
  };
};
