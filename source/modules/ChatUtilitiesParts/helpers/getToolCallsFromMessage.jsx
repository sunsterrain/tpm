export let getToolCallsFromMessage = (value2) => {
  if (!value2) return [];
  let function_call = value2.function_call || value2.tool_calls,
    value3 =
      Array.isArray(value2.content) &&
      value2.content.find((item) => "tool_use" === item.type);
  if (!function_call && !value3) return [];
  let items = [];
  if (function_call)
    items = value2.function_call
      ? [
          {
            id: "",
            type: "function",
            function: value2.function_call,
          },
        ]
      : value2.tool_calls;
  else if (value3) {
    let found = value2.content.find((item) => "tool_use" === item.type);
    if ("string" == typeof found.input_json_string) return [];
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
