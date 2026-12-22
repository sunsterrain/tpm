function ContextUsageCalculator({
  messages,
  modelInfo,
  selectedMultimodelIDs,
}) {
  const lastAssistantMessage = messages.findLast(
    (message) => message.role === "assistant",
  );
  const total_tokens = lastAssistantMessage?.usage?.total_tokens || 0;
  const currentContextLengthPercent =
    selectedMultimodelIDs.length > 1
      ? 0
      : Math.round((1e4 * total_tokens) / modelInfo?.contextLength) / 100;
  const contextLengthImage = `conic-gradient(${currentContextLengthPercent <= 60 ? "rgb(34 197 94)" : currentContextLengthPercent <= 80 ? "rgb(255 193 7)" : "rgb(255 139 139)"} 0deg ${(currentContextLengthPercent / 100) * 360}deg, transparent ${(currentContextLengthPercent / 100) * 360}deg)`;
  return {
    lastAssistantMessage,
    currentContextLength: total_tokens,
    currentContextLengthPercent,
    contextLengthImage,
  };
}
export { ContextUsageCalculator };
