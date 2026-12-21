import { handleRemoteResponsesLocalResponses } from "./handleRemoteResponsesLocalResponses.jsx";
export const handleRemoteMessagesLocalMessages = ({
  remoteMessages,
  localMessages,
  deletedMessageUUIDs = [],
  deletedResponseIDs = [],
}) => {
  let items = [...remoteMessages],
    value = ((items2) => {
      let result = {},
        callback = (value2) => {
          for (let item of ((result[value2.uuid] = value2),
          value2.threads || []))
            for (let item2 of item.messages) callback(item2);
        };
      for (let item of items2) callback(item);
      return result;
    })(remoteMessages),
    isMissing = !1,
    set = new Set(deletedMessageUUIDs);
  for (let localMessage of localMessages) {
    let valueEntry = value[localMessage.uuid];
    if (!set.has(localMessage.uuid)) {
      if (!valueEntry) {
        items.push(localMessage);
        isMissing = !0;
        continue;
      }
      if (valueEntry && "tm_multi_responses" === localMessage.type) {
        let { hasChanges, resolvedResponses } =
          handleRemoteResponsesLocalResponses({
            remoteResponses: valueEntry.responses || [],
            localResponses: localMessage.responses || [],
            deletedMessageUUIDs,
            deletedResponseIDs,
          });
        if (hasChanges) {
          let index = items.findIndex((item) => item.uuid === valueEntry.uuid);
          -1 !== index &&
            (items[index] = {
              ...items[index],
              responses: resolvedResponses,
            });
          isMissing = !0;
        }
      }
    }
  }
  isMissing &&
    items.sort(
      (left, right) => new Date(left?.createdAt) - new Date(right?.createdAt),
    );
  return {
    hasChanges: isMissing,
    resolvedMessages: items,
  };
};
