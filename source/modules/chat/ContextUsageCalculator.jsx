let ContextUsageCalculatorApi;
ContextUsageCalculatorApi = {
  f: function ({
    messages,
    modelInfo,
    selectedMultimodelIDs
  }) {
    let n = messages.findLast(e => "assistant" === e.role),
      r = n?.usage?.total_tokens || 0,
      i = selectedMultimodelIDs.length > 1 ? 0 : Math.round(1e4 * r / modelInfo?.contextLength) / 100,
      a = `conic-gradient(${i <= 60 ? "rgb(34 197 94)" : i <= 80 ? "rgb(255 193 7)" : "rgb(255 139 139)"} 0deg ${i / 100 * 360}deg, transparent ${i / 100 * 360}deg)`;
    return {
      lastAssistantMessage: n,
      currentContextLength: r,
      currentContextLengthPercent: i,
      contextLengthImage: a
    };
  }
};
export { ContextUsageCalculatorApi };
