function ContextUsageCalculator({
  messages,
  modelInfo,
  selectedMultimodelIDs,
}) {
  let value = messages.findLast((message) => message.role === "assistant"),
    total_tokens = value?.usage?.total_tokens || 0,
    number =
      selectedMultimodelIDs.length > 1
        ? 0
        : Math.round((1e4 * total_tokens) / modelInfo?.contextLength) / 100,
    text = `conic-gradient(${number <= 60 ? "rgb(34 197 94)" : number <= 80 ? "rgb(255 193 7)" : "rgb(255 139 139)"} 0deg ${(number / 100) * 360}deg, transparent ${(number / 100) * 360}deg)`;
  return {
    lastAssistantMessage: value,
    currentContextLength: total_tokens,
    currentContextLengthPercent: number,
    contextLengthImage: text,
  };
}
export { ContextUsageCalculator };
