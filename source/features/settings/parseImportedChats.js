export function parseImportedChats(items) {
  if (!items?.length) throw Error("Invalid or empty data");
  const checkedChats = items.map((item) => {
    try {
      const messages = [];
      let error = item.mapping[item.current_node];
      do {
        const role = error.message.author.role;
        const content = error.message.content;
        const joined = content?.parts?.filter(Boolean).join("\n");
        if (["user", "assistant"].includes(role) && joined) {
          const createdAt = error.message.create_time
            ? new Date(1e3 * error.message.create_time)
            : new Date();
          const updatedAt = error.update_time ? new Date(1e3 * error.update_time) : createdAt;
          messages.unshift({
            id: error.id,
            role,
            content: joined,
            createdAt,
            updatedAt,
          });
        }
        error = item.mapping[error.parent];
      } while (error.parent);
      return {
        chatID: item.id,
        chatTitle: item.title,
        createdAt: new Date(1e3 * item.create_time),
        updatedAt: new Date(1e3 * (item.update_time || item.create_time)),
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
    failedChats: checkedChats.filter((item) => item.failed).map((item) => item.item),
    validChats: checkedChats.filter((item) => !item.failed),
  };
}
