export const parseChatHash = (url) => {
  try {
    const hash = new URL(url).hash;
    if (!hash.startsWith("#chat="))
      return {
        chatId: null,
        messageId: null,
      };
    const [text, value2] = hash.substring(1).split("&");
    const chatId = text.split("=")[1];
    const messageId = new URLSearchParams(value2).get("messageId");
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
