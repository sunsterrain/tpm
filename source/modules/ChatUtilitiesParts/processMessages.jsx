import { cloneValue } from "../ChatUtilities.jsx";
export function processMessages({ messages, mode }) {
  let r = cloneValue(messages),
    o = {
      type: "ephemeral",
      ttl: mode,
    };
  for (let e = r.length - 1; e >= 0; e--) {
    let t = r[e];
    if ("string" == typeof t.content && t.content.trim()) {
      t.content = [
        {
          type: "text",
          text: t.content,
          cache_control: o,
        },
      ];
      break;
    }
    if (Array.isArray(t.content))
      for (let e = t.content.length - 1; e >= 0; e--) {
        let a = t.content[e];
        if (
          "thinking" !== a.type &&
          ("text" !== a.type || "string" != typeof a.text || a.text.trim())
        ) {
          t.content[e] = {
            ...a,
            cache_control: o,
          };
          return r;
        }
      }
  }
  return r;
}
