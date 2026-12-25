import { mergeResponses } from "./handleRemoteResponsesLocalResponses.jsx";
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

const mergeMessages = ({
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
export { mergeMessages };
