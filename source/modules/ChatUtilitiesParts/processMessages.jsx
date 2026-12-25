import { cloneValue } from "../ChatUtilities.jsx";
export function processMessages({ messages, mode }) {
  const list = cloneValue(messages);
  const cacheControl = {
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
          cache_control: cacheControl,
        },
      ];
      break;
    }
    if (Array.isArray(listEntry.content)) {
      for (
        let partIndex = listEntry.content.length - 1;
        partIndex >= 0;
        partIndex--
      ) {
        const contentPart = listEntry.content[partIndex];
        if (
          contentPart.type !== "thinking" &&
          (contentPart.type !== "text" ||
            typeof contentPart.text != "string" ||
            contentPart.text.trim())
        ) {
          listEntry.content[partIndex] = {
            ...contentPart,
            cache_control: cacheControl,
          };
          return list;
        }
      }
    }
  }
  return list;
}
