// Temporary chats live in memory only; this has the same methods as the stored chat list.
const temporaryChats = new Map<any, any>();
let pendingUpdate: any = Promise.resolve();
export const temporaryChatStore = {
  has: (chatID: string) => temporaryChats.has(chatID),
  addChats: async (items: any) => {
    for (const item of items)
      temporaryChats.set(item.id, {
        ...item,
        chatID: item.id,
      });
  },
  getChatData: async (chatID: string) => temporaryChats.get(chatID),
  getChatDataWithLock: (chatID: string, readChat: (value: any) => void) => {
    const task = pendingUpdate.then(() => readChat(temporaryChats.get(chatID)));
    pendingUpdate = task.catch(() => {});
    return task;
  },
  bulkUpdateChatFields: (updates: ArrayLike<unknown> | Record<string, unknown>) => {
    const task = pendingUpdate.then(async () => {
      const result: Record<string, any> = {};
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
  deleteChatsByIDs: async (items: string[]) => {
    for (const item of items) temporaryChats.delete(item);
  },
};
