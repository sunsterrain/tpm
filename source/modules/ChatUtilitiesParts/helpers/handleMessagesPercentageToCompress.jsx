export const handleMessagesPercentageToCompress = ({
  messages,
  percentageToCompress = 0.7,
}) => {
  if (!messages || messages.length === 0)
    return {
      messages: [],
      endingMessageUUID: null,
      summarizedMessagesCount: 0,
    };
  const compressUntilIndex = Math.floor(messages.length * percentageToCompress);
  const sliced = messages.slice(0, compressUntilIndex + 1);
  for (; sliced.length > 0 && sliced[sliced.length - 1].role !== "assistant"; )
    sliced.pop();
  const uuid = sliced.length > 0 ? sliced[sliced.length - 1].uuid : null;
  const total = messages
    .slice(0, sliced.length)
    .map(
      (message) => message.appliedContextSummary?.summarizedMessagesCount || 1,
    )
    .reduce(
      (accumulator, summarizedMessagesCount) =>
        accumulator + summarizedMessagesCount,
      0,
    );
  return {
    messages: sliced,
    endingMessageUUID: uuid,
    summarizedMessagesCount: total,
  };
};
