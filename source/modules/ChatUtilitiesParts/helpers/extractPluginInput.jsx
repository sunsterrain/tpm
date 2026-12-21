import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
export let extractPluginInput = (value2) => {
  let text = "",
    items = [];
  value2 &&
    ("string" == typeof value2.content
      ? (text = value2.content)
      : Array.isArray(value2.content) &&
        value2.content.forEach((item) => {
          "text" === item.type
            ? (text += item.text + "\n")
            : item.id && SYNCABLE_BLOCK_TYPES.includes(item.type)
              ? items.push({
                  id: item.id || "",
                  type: item.metadata?.type || "",
                  url: item.sync?.url,
                  name: item.metadata?.name || "Unknown",
                  size: item.metadata?.size || 0,
                  localBlobID: item.metadata?.localBlobID,
                })
              : console.warn("Unsupported content type for plugin:", item.type);
        }));
  return {
    text: text,
    attachments: items,
  };
};
