export function handleHistoryMessagesResponseID({
  historyMessages,
  responseID,
}) {
  return historyMessages.map((historyMessage) =>
    "tm_multi_responses" !== historyMessage.type ||
    historyMessage.primaryResponseID
      ? historyMessage
      : {
          ...historyMessage,
          primaryResponseID: responseID,
        },
  );
}
