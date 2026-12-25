export const getToolCallsFromMessage = (message) => {
  if (!message) return [];
  const function_call = message.function_call || message.tool_calls;
  const toolUseBlock =
    Array.isArray(message.content) &&
    message.content.find((item) => item.type === "tool_use");
  if (!function_call && !toolUseBlock) return [];
  let items = [];
  if (function_call)
    items = message.function_call
      ? [
          {
            id: "",
            type: "function",
            function: message.function_call,
          },
        ]
      : message.tool_calls;
  else if (toolUseBlock) {
    const found = message.content.find((item) => item.type === "tool_use");
    if (typeof found.input_json_string == "string") return [];
    items = [found].map((item) => ({
      id: item.id,
      index: 0,
      type: "function",
      function: {
        name: item.name,
        arguments: JSON.stringify(item.input),
      },
    }));
  }
  return items;
};
