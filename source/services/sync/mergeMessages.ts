import type { Message } from "../../shared/types";
import type { ModelBranch } from "../../shared/types";

function getRemoteMessagesByID(messages: Message[]) {
  const result: Record<string, any> = {};
  const indexMessage = (message: Message) => {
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
}: {
  remoteMessages: Message[];
  localMessages: Message[];
  deletedMessageUUIDs?: string[];
  deletedResponseIDs?: string[] | Iterable<string>;
}) => {
  const resolvedMessages = [...remoteMessages];
  const remoteMessagesByID = getRemoteMessagesByID(remoteMessages);
  let anyChanges = false;
  const deletedMessageUUIDsSet = new Set(deletedMessageUUIDs);
  for (const localMessage of localMessages) {
    const remoteMessage = remoteMessagesByID[localMessage.uuid];
    if (!deletedMessageUUIDsSet.has(localMessage.uuid)) {
      if (!remoteMessage) {
        resolvedMessages.push(localMessage);
        anyChanges = true;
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
          const resolvedMessageIndex = resolvedMessages.findIndex(
            (resolvedMessage) => resolvedMessage.uuid === remoteMessage.uuid,
          );
          if (resolvedMessageIndex !== -1) {
            resolvedMessages[resolvedMessageIndex] = {
              ...resolvedMessages[resolvedMessageIndex],
              responses: resolvedResponses,
            };
          }
          anyChanges = true;
        }
      }
    }
  }
  if (anyChanges) {
    resolvedMessages.sort(
      (left: any, right: any) =>
        Number(new Date(left?.createdAt)) - Number(new Date(right?.createdAt)),
    );
  }
  return {
    hasChanges: anyChanges,
    resolvedMessages,
  };
};

export const mergeResponses = ({
  remoteResponses,
  localResponses,
  deletedMessageUUIDs,
  deletedResponseIDs,
}: {
  remoteResponses: any[];
  localResponses: ModelBranch[];
  deletedMessageUUIDs: string[];
  deletedResponseIDs: any;
}) => {
  const resolvedResponses = [...remoteResponses];
  const remoteResponsesByID = Object.fromEntries(
    remoteResponses.map((remoteResponse) => [remoteResponse.id, remoteResponse]),
  );
  const deletedResponseIDsSet = new Set(deletedResponseIDs);
  let anyChanges = false;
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
        const resolvedResponseIndex = resolvedResponses.findIndex(
          (resolvedResponse) => resolvedResponse.id === localResponse.id,
        );
        if (resolvedResponseIndex !== -1) {
          resolvedResponses[resolvedResponseIndex] = {
            ...resolvedResponses[resolvedResponseIndex],
            ...(tokenUsage
              ? {
                  tokenUsage: localResponse.tokenUsage,
                }
              : {}),
            messages: resolvedMessages,
          };
        }
        anyChanges = true;
      }
    } else {
      resolvedResponses.push(localResponse);
      anyChanges = true;
    }
  }
  return {
    hasChanges: anyChanges,
    resolvedResponses,
  };
};
