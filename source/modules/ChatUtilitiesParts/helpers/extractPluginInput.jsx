import { SYNCABLE_BLOCK_TYPES } from "../../state/ApplicationConstants.jsx";
export const extractPluginInput = (message) => {
  let text = "";
  const attachments = [];
  if (message) {
    if (typeof message.content == "string") {
      text = message.content;
    } else if (Array.isArray(message.content)) {
      message.content.forEach((item) => {
        if (item.type === "text") {
          text += item.text + "\n";
        } else if (item.id && SYNCABLE_BLOCK_TYPES.includes(item.type)) {
          attachments.push({
            id: item.id || "",
            type: item.metadata?.type || "",
            url: item.sync?.url,
            name: item.metadata?.name || "Unknown",
            size: item.metadata?.size || 0,
            localBlobID: item.metadata?.localBlobID,
          });
        } else {
          console.warn("Unsupported content type for plugin:", item.type);
        }
      });
    }
  }
  return {
    text,
    attachments,
  };
};
