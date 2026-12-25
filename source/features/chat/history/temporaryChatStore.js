// Temporary chats live in memory only; this has the same methods as the stored chat list.
const temporaryChats = new Map();
let pendingUpdate = Promise.resolve();
export const temporaryChatStore = {
  has: (chatID) => temporaryChats.has(chatID),
  addChats: async (items) => {
    for (const item of items)
      temporaryChats.set(item.id, {
        ...item,
        chatID: item.id,
      });
  },
  getChatData: async (chatID) => temporaryChats.get(chatID),
  getChatDataWithLock: (chatID, readChat) => {
    const task = pendingUpdate.then(() => readChat(temporaryChats.get(chatID)));
    pendingUpdate = task.catch(() => {});
    return task;
  },
  bulkUpdateChatFields: (updates) => {
    const task = pendingUpdate.then(async () => {
      const result = {};
      for (const [key, update] of Object.entries(updates)) {
        const chat = temporaryChats.get(key);
        if (!chat) continue;
        const chatChanges = typeof update == "function" ? await update(chat) : update;
        const updatedChat = {
          ...chat,
          ...chatChanges,
        };
        temporaryChats.set(key, updatedChat);
        result[key] = updatedChat;
      }
      return result;
    });
    pendingUpdate = task.catch(() => {});
    return task;
  },
  deleteChatsByIDs: async (items) => {
    for (const item of items) temporaryChats.delete(item);
  },
};
