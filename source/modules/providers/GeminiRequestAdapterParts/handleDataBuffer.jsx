export const handleDataBuffer = ({
  data,
  buffer = {}
}) => {
  switch (data.type) {
    case "response.created":
    case "response.in_progress":
      {
        let l = data.response || {};
        return {
          ...buffer,
          ...l,
          output: Array.isArray(l.output) && l.output.length > 0 ? l.output : buffer.output || l.output || []
        };
      }
    case "response.output_item.added":
      return {
        ...buffer,
        ...(data.item?.type === "reasoning" ? {
          _reasoning_start: buffer._reasoning_start ?? Date.now()
        } : {}),
        output: (buffer.output || []).concat(data.item ? [data.item] : [])
      };
    case "response.content_part.added":
      {
        let {
          output_index,
          part
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => {
            if (s === output_index) {
              let s = o.content || [];
              return {
                ...o,
                content: s.concat(part || [])
              };
            }
            return o;
          })
        };
      }
    case "response.output_text.delta":
      {
        let {
          output_index,
          content_index,
          delta
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => {
            if (s !== output_index) return o;
            let d = [...(o.content || [])],
              p = d[content_index] || {
                type: "output_text",
                text: ""
              };
            return d[content_index] = {
              ...p,
              text: (p.text || "") + (delta || "")
            }, {
              ...o,
              content: d
            };
          })
        };
      }
    case "response.output_text.annotation.added":
      {
        let {
          output_index,
          content_index,
          annotation
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => {
            if (s !== output_index) return o;
            let d = [...(o.content || [])],
              p = d[content_index] || {
                type: "output_text",
                text: ""
              };
            return d[content_index] = {
              ...p,
              annotations: (p.annotations || []).concat(annotation || [])
            }, {
              ...o,
              content: d
            };
          })
        };
      }
    case "response.reasoning_summary_part.added":
      {
        let {
          output_index,
          part
        } = data;
        return {
          ...buffer,
          _reasoning_start: buffer._reasoning_start ?? Date.now(),
          output: (buffer.output || []).map((o, s) => {
            if (s === output_index) {
              let s = o.summary || [];
              return {
                ...o,
                summary: s.concat(part || [])
              };
            }
            return o;
          })
        };
      }
    case "response.reasoning_summary_text.delta":
    case "response.reasoning_text.delta":
      {
        let {
            output_index,
            delta
          } = data,
          c = data.summary_index ?? data.content_index;
        return {
          ...buffer,
          _reasoning_start: buffer._reasoning_start ?? Date.now(),
          output: (buffer.output || []).map((o, s) => {
            if (s !== output_index) return o;
            let d = [...(o.summary || [])],
              p = d[c] || {
                type: "summary_text",
                text: ""
              };
            return d[c] = {
              ...p,
              text: (p.text || "") + (delta || "")
            }, {
              ...o,
              summary: d
            };
          })
        };
      }
    case "response.reasoning_summary_part.done":
      return {
        ...buffer,
        _reasoning_finish: Date.now()
      };
    case "response.function_call_arguments.delta":
      {
        let {
          output_index,
          delta
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => s === output_index ? {
            ...o,
            arguments: (o.arguments || "") + (delta || "")
          } : o)
        };
      }
    case "response.code_interpreter_call_code.delta":
      {
        let {
          output_index,
          delta
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => {
            if (s === output_index) {
              let s = o.code || "";
              return {
                ...o,
                code: s + (delta || "")
              };
            }
            return o;
          })
        };
      }
    case "response.code_interpreter_call.completed":
      {
        let {
          output_index
        } = data;
        return {
          ...buffer,
          output: (buffer.output || []).map((o, s) => s === output_index ? {
            ...o,
            status: "completed"
          } : o)
        };
      }
    case "response.output_item.done":
      {
        let {
          item
        } = data;
        return {
          ...buffer,
          ...("reasoning" === item.type ? {
            _reasoning_finish: Date.now()
          } : {}),
          output: (buffer.output || []).map(o => o.id === item.id ? item : o)
        };
      }
    case "response.completed":
    case "response.incomplete":
    case "response.failed":
      {
        let l = data.response || {};
        return {
          ...buffer,
          ...l,
          output: Array.isArray(l.output) && l.output.length > 0 ? l.output : buffer.output || l.output || []
        };
      }
    case "error":
      throw Error(data?.error?.message || "Unknown streaming error");
    default:
      return buffer;
  }
};
