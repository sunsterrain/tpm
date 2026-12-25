export const parseChatHash = (url) => {
  try {
    const hash = new URL(url).hash;
    if (!hash.startsWith("#chat="))
      return {
        chatId: null,
        messageId: null,
      };
    const [text, queryPart] = hash.substring(1).split("&");
    const chatId = text.split("=")[1];
    const messageId = new URLSearchParams(queryPart).get("messageId");
    return {
      chatId,
      messageId,
    };
  } catch (error) {
    console.error("Error parsing URL:", error);
    return {
      chatId: null,
      messageId: null,
    };
  }
};
