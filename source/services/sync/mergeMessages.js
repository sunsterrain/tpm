function getRemoteMessagesByID(messages) {
  const result = {};
  const indexMessage = (message) => {
    result[message.uuid] = message;
    for (const item of message.threads || []) {
      for (const message of item.messages) indexMessage(message);
    }
  };
  for (const item of messages) indexMessage(item);
  return result;
}

export const mergeMessages = ({
  remoteMessages,
  localMessages,
  deletedMessageUUIDs = [],
  deletedResponseIDs = [],
}) => {
  const resolvedMessages = [...remoteMessages];
  const remoteMessagesByID = getRemoteMessagesByID(remoteMessages);
  let hasChanges2 = false;
  const deletedMessageUUIDsSet = new Set(deletedMessageUUIDs);
  for (const localMessage of localMessages) {
    const remoteMessage = remoteMessagesByID[localMessage.uuid];
    if (!deletedMessageUUIDsSet.has(localMessage.uuid)) {
      if (!remoteMessage) {
        resolvedMessages.push(localMessage);
        hasChanges2 = true;
        continue;
      }
      if (remoteMessage && localMessage.type === "tm_multi_responses") {
        const { hasChanges, resolvedResponses } = mergeResponses({
          remoteResponses: remoteMessage.responses || [],
          localResponses: localMessage.responses || [],
          deletedMessageUUIDs,
          deletedResponseIDs,
        });
        if (hasChanges) {
          const index = resolvedMessages.findIndex(
            (resolvedMessage) => resolvedMessage.uuid === remoteMessage.uuid,
          );
          if (index !== -1) {
            resolvedMessages[index] = {
              ...resolvedMessages[index],
              responses: resolvedResponses,
            };
          }
          hasChanges2 = true;
        }
      }
    }
  }
  if (hasChanges2) {
    resolvedMessages.sort(
      (left, right) => new Date(left?.createdAt) - new Date(right?.createdAt),
    );
  }
  return {
    hasChanges: hasChanges2,
    resolvedMessages,
  };
};

export const mergeResponses = ({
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
