export let parseChatHash = (url) => {
  try {
    let hash = new URL(url).hash;
    if (!hash.startsWith("#chat="))
      return {
        chatId: null,
        messageId: null,
      };
    let [text, value2] = hash.substring(1).split("&"),
      value3 = text.split("=")[1],
      value4 = new URLSearchParams(value2).get("messageId");
    return {
      chatId: value3,
      messageId: value4,
    };
  } catch (error) {
    console.error("Error parsing URL:", error);
    return {
      chatId: null,
      messageId: null,
    };
  }
};
