export function parseImportedChats(items: any) {
  if (!items?.length) throw Error("Invalid or empty data");
  const checkedChats = items.map((item: any) => {
    try {
      const messages: any[] = [];
      let error = item.mapping[item.current_node];
      do {
        const role = error.message.author.role;
        const content = error.message.content;
        const messageText = content?.parts?.filter(Boolean).join("\n");
        if (["user", "assistant"].includes(role) && messageText) {
          const createdAt = error.message.create_time
            ? new Date(1000 * error.message.create_time)
            : new Date();
          const updatedAt = error.update_time ? new Date(1000 * error.update_time) : createdAt;
          messages.unshift({
            id: error.id,
            role,
            content: messageText,
            createdAt,
            updatedAt,
          });
        }
        error = item.mapping[error.parent];
      } while (error.parent);
      return {
        chatID: item.id,
        chatTitle: item.title,
        createdAt: new Date(1000 * item.create_time),
        updatedAt: new Date(1000 * (item.update_time || item.create_time)),
        messages,
      };
    } catch (error) {
      console.error("import from openai failed:", error, item);
      return {
        failed: true,
        item,
      };
    }
  });
  return {
    failedChats: checkedChats.filter((item: any) => item.failed).map((item: any) => item.item),
    validChats: checkedChats.filter((item: any) => !item.failed),
  };
}
