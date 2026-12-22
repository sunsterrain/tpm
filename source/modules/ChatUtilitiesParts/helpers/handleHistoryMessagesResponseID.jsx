export function handleHistoryMessagesResponseID({
  historyMessages,
  responseID,
}) {
  return historyMessages.map((historyMessage) =>
    historyMessage.type !== "tm_multi_responses" ||
    historyMessage.primaryResponseID
      ? historyMessage
      : {
          ...historyMessage,
          primaryResponseID: responseID,
        },
  );
}
