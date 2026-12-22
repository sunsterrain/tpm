import { mergeResponses } from "./handleRemoteResponsesLocalResponses.jsx";
const mergeMessages = ({
  remoteMessages,
  localMessages,
  deletedMessageUUIDs = [],
  deletedResponseIDs = [],
}) => {
  const resolvedMessages = [...remoteMessages];
  const value = ((items2) => {
    const result = {};
    const callback = (message) => {
      for (const item of ((result[message.uuid] = message),
      message.threads || [])) {
        for (const message of item.messages) callback(message);
      }
    };
    for (const item of items2) callback(item);
    return result;
  })(remoteMessages);
  let hasChanges2 = false;
  const set = new Set(deletedMessageUUIDs);
  for (const localMessage of localMessages) {
    const valueEntry = value[localMessage.uuid];
    if (!set.has(localMessage.uuid)) {
      if (!valueEntry) {
        resolvedMessages.push(localMessage);
        hasChanges2 = true;
        continue;
      }
      if (valueEntry && localMessage.type === "tm_multi_responses") {
        const { hasChanges, resolvedResponses } = mergeResponses({
          remoteResponses: valueEntry.responses || [],
          localResponses: localMessage.responses || [],
          deletedMessageUUIDs,
          deletedResponseIDs,
        });
        if (hasChanges) {
          const index = resolvedMessages.findIndex(
            (resolvedMessage) => resolvedMessage.uuid === valueEntry.uuid,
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
