export let handleMessagesPercentageToCompress = ({
  messages,
  percentageToCompress = 0.7,
}) => {
  if (!messages || messages.length === 0)
    return {
      messages: [],
      endingMessageUUID: null,
      summarizedMessagesCount: 0,
    };
  let value2 = Math.floor(messages.length * percentageToCompress),
    sliced = messages.slice(0, value2 + 1);
  for (; sliced.length > 0 && sliced[sliced.length - 1].role !== "assistant"; )
    sliced.pop();
  let uuid = sliced.length > 0 ? sliced[sliced.length - 1].uuid : null,
    total = messages
      .slice(0, sliced.length)
      .map((item) => item.appliedContextSummary?.summarizedMessagesCount || 1)
      .reduce((accumulator, item) => accumulator + item, 0);
  return {
    messages: sliced,
    endingMessageUUID: uuid,
    summarizedMessagesCount: total,
  };
};
