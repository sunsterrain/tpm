import { mergeMessages } from "./handleRemoteMessagesLocalMessages.jsx";
const mergeResponses = ({
  remoteResponses,
  localResponses,
  deletedMessageUUIDs,
  deletedResponseIDs,
}) => {
  const resolvedResponses = [...remoteResponses];
  const value = Object.fromEntries(
    remoteResponses.map((remoteResponse) => [
      remoteResponse.id,
      remoteResponse,
    ]),
  );
  const set = new Set(deletedResponseIDs);
  let hasChanges2 = false;
  for (const localResponse of localResponses) {
    if (set.has(localResponse.id)) continue;
    const valueEntry = value[localResponse.id];
    if (valueEntry) {
      const { hasChanges, resolvedMessages } = mergeMessages({
        remoteMessages: valueEntry.messages || [],
        localMessages: localResponse.messages || [],
        deletedMessageUUIDs,
        deletedResponseIDs,
      });
      const tokenUsage =
        localResponse.tokenUsage &&
        (!valueEntry.tokenUsage ||
          new Date(localResponse.tokenUsage.recordedAt || 0) >
            new Date(valueEntry.tokenUsage.recordedAt || 0));
      if (hasChanges || tokenUsage) {
        const index = resolvedResponses.findIndex(
          (resolvedResponse) => resolvedResponse.id === localResponse.id,
        );
        if (index !== -1) {
          resolvedResponses[index] = {
            ...resolvedResponses[index],
            ...(tokenUsage
              ? {
                  tokenUsage: localResponse.tokenUsage,
                }
              : {}),
            messages: resolvedMessages,
          };
        }
        hasChanges2 = true;
      }
    } else {
      resolvedResponses.push(localResponse);
      hasChanges2 = true;
    }
  }
  return {
    hasChanges: hasChanges2,
    resolvedResponses,
  };
};
export { mergeResponses };
