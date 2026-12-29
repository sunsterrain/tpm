export const applyResponsesStreamEvent = ({
  data,
  buffer = {},
}: {
  data: any;
  buffer?: Record<string, any>;
}) => {
  switch (data.type) {
    case "response.created":
    case "response.in_progress": {
      const response = data.response || {};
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
      const { output_index, part } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index === output_index) {
            const content = item.content || [];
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
      const { output_index, content_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index !== output_index) return item;
          const contentParts = [...(item.content || [])];
          const existingPart = contentParts[content_index] || {
            type: "output_text",
            text: "",
          };
          contentParts[content_index] = {
            ...existingPart,
            text: (existingPart.text || "") + (delta || ""),
          };
          return {
            ...item,
            content: contentParts,
          };
        }),
      };
    }
    case "response.output_text.annotation.added": {
      const { output_index, content_index, annotation } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index !== output_index) return item;
          const contentParts = [...(item.content || [])];
          const existingPart = contentParts[content_index] || {
            type: "output_text",
            text: "",
          };
          contentParts[content_index] = {
            ...existingPart,
            annotations: (existingPart.annotations || []).concat(annotation || []),
          };
          return {
            ...item,
            content: contentParts,
          };
        }),
      };
    }
    case "response.reasoning_summary_part.added": {
      const { output_index, part } = data;
      return {
        ...buffer,
        _reasoning_start: buffer._reasoning_start ?? Date.now(),
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index === output_index) {
            const summary = item.summary || [];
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
      const { output_index, delta } = data;
      const summary_index = data.summary_index ?? data.content_index;
      return {
        ...buffer,
        _reasoning_start: buffer._reasoning_start ?? Date.now(),
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index !== output_index) return item;
          const summary = [...(item.summary || [])];
          const existingPart = summary[summary_index] || {
            type: "summary_text",
            text: "",
          };
          summary[summary_index] = {
            ...existingPart,
            text: (existingPart.text || "") + (delta || ""),
          };
          return {
            ...item,
            summary,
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
      const { output_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) =>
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
      const { output_index, delta } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) => {
          if (index === output_index) {
            const code = item.code || "";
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
      const { output_index } = data;
      return {
        ...buffer,
        output: (buffer.output || []).map((item: any, index: number) =>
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
      const { item } = data;
      return {
        ...buffer,
        ...(item.type === "reasoning"
          ? {
              _reasoning_finish: Date.now(),
            }
          : {}),
        output: (buffer.output || []).map((outputItem: any) =>
          outputItem.id === item.id ? item : outputItem,
        ),
      };
    }
    case "response.completed":
    case "response.incomplete":
    case "response.failed": {
      const response = data.response || {};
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
