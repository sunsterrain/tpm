import { cloneValue } from "../ChatUtilities.jsx";
export function processMessages({ messages, mode }) {
  const list = cloneValue(messages);
  const options = {
    type: "ephemeral",
    ttl: mode,
  };
  for (let index = list.length - 1; index >= 0; index--) {
    const listEntry = list[index];
    if (typeof listEntry.content == "string" && listEntry.content.trim()) {
      listEntry.content = [
        {
          type: "text",
          text: listEntry.content,
          cache_control: options,
        },
      ];
      break;
    }
    if (Array.isArray(listEntry.content)) {
      for (let index2 = listEntry.content.length - 1; index2 >= 0; index2--) {
        const value = listEntry.content[index2];
        if (
          value.type !== "thinking" &&
          (value.type !== "text" ||
            typeof value.text != "string" ||
            value.text.trim())
        ) {
          listEntry.content[index2] = {
            ...value,
            cache_control: options,
          };
          return list;
        }
      }
    }
  }
  return list;
}
