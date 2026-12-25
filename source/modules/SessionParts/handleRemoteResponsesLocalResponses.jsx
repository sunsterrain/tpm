import { mergeMessages } from "./handleRemoteMessagesLocalMessages.jsx";
const mergeResponses = ({
  remoteResponses,
  localResponses,
  deletedMessageUUIDs,
  deletedResponseIDs,
}) => {
  const resolvedResponses = [...remoteResponses];
  const remoteResponsesByID = Object.fromEntries(
    remoteResponses.map((remoteResponse) => [
      remoteResponse.id,
      remoteResponse,
    ]),
  );
  const deletedResponseIDsSet = new Set(deletedResponseIDs);
  let hasChanges2 = false;
  for (const localResponse of localResponses) {
    if (deletedResponseIDsSet.has(localResponse.id)) continue;
    const remoteResponse = remoteResponsesByID[localResponse.id];
    if (remoteResponse) {
      const { hasChanges, resolvedMessages } = mergeMessages({
        remoteMessages: remoteResponse.messages || [],
        localMessages: localResponse.messages || [],
        deletedMessageUUIDs,
        deletedResponseIDs,
      });
      const tokenUsage =
        localResponse.tokenUsage &&
        (!remoteResponse.tokenUsage ||
          new Date(localResponse.tokenUsage.recordedAt || 0) >
            new Date(remoteResponse.tokenUsage.recordedAt || 0));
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
