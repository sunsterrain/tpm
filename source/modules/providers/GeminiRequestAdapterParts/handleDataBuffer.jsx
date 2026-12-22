export const handleDataBuffer = ({ data, buffer = {} }) => {
  switch (data.type) {
    case "response.created":
    case "response.in_progress": {
      let response = data.response || {};
      return {
        ...buffer,
        ...response,
        output:
          Array.isArray(response.output) && response.output.length > 0
            ? response.output
            : buffer.output || response.output || [],
      };
    }
    case "response.output_item.added":
      return {
        ...buffer,
        ...(data.item?.type === "reasoning"
          ? {
              _reasoning_start: buffer._reasoning_start ?? Date.now(),
            }
          : {}),
        output: (buffer.output || []).concat(data.item ? [data.item] : []),
      };
    case "response.content_part.added": {
      let { output_index, part } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) => {
          if (index === output_index) {
            let content = item.content || [];
            return {
              ...item,
              content: content.concat(part || []),
            };
          }
          return item;
        }),
      };
    }
    case "response.output_text.delta": {
      let { output_index, content_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) => {
          if (index !== output_index) return item;
          let items = [...(item.content || [])],
            item2 = items[content_index] || {
              type: "output_text",
              text: "",
            };
          items[content_index] = {
            ...item2,
            text: (item2.text || "") + (delta || ""),
          };
          return {
            ...item,
            content: items,
          };
        }),
      };
    }
    case "response.output_text.annotation.added": {
      let { output_index, content_index, annotation } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) => {
          if (index !== output_index) return item;
          let items = [...(item.content || [])],
            item2 = items[content_index] || {
              type: "output_text",
              text: "",
            };
          items[content_index] = {
            ...item2,
            annotations: (item2.annotations || []).concat(annotation || []),
          };
          return {
            ...item,
            content: items,
          };
        }),
      };
    }
    case "response.reasoning_summary_part.added": {
      let { output_index, part } = data;
      return {
        ...buffer,
        _reasoning_start: buffer._reasoning_start ?? Date.now(),
        output: (buffer.output || []).map((item, index) => {
          if (index === output_index) {
            let summary = item.summary || [];
            return {
              ...item,
              summary: summary.concat(part || []),
            };
          }
          return item;
        }),
      };
    }
    case "response.reasoning_summary_text.delta":
    case "response.reasoning_text.delta": {
      let { output_index, delta } = data,
        summary_index = data.summary_index ?? data.content_index;
      return {
        ...buffer,
        _reasoning_start: buffer._reasoning_start ?? Date.now(),
        output: (buffer.output || []).map((item, index) => {
          if (index !== output_index) return item;
          let items = [...(item.summary || [])],
            item2 = items[summary_index] || {
              type: "summary_text",
              text: "",
            };
          items[summary_index] = {
            ...item2,
            text: (item2.text || "") + (delta || ""),
          };
          return {
            ...item,
            summary: items,
          };
        }),
      };
    }
    case "response.reasoning_summary_part.done":
      return {
        ...buffer,
        _reasoning_finish: Date.now(),
      };
    case "response.function_call_arguments.delta": {
      let { output_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) =>
          index === output_index
            ? {
                ...item,
                arguments: (item.arguments || "") + (delta || ""),
              }
            : item,
        ),
      };
    }
    case "response.code_interpreter_call_code.delta": {
      let { output_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) => {
          if (index === output_index) {
            let code = item.code || "";
            return {
              ...item,
              code: code + (delta || ""),
            };
          }
          return item;
        }),
      };
    }
    case "response.code_interpreter_call.completed": {
      let { output_index } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item, index) =>
          index === output_index
            ? {
                ...item,
                status: "completed",
              }
            : item,
        ),
      };
    }
    case "response.output_item.done": {
      let { item } = data;
      return {
        ...buffer,
        ...(item.type === "reasoning"
          ? {
              _reasoning_finish: Date.now(),
            }
          : {}),
        output: (buffer.output || []).map((item2) =>
          item2.id === item.id ? item : item2,
        ),
      };
    }
    case "response.completed":
    case "response.incomplete":
    case "response.failed": {
      let response = data.response || {};
      return {
        ...buffer,
        ...response,
        output:
          Array.isArray(response.output) && response.output.length > 0
            ? response.output
            : buffer.output || response.output || [],
      };
    }
    case "error":
      throw Error(data?.error?.message || "Unknown streaming error");
    default:
      return buffer;
  }
};
