import { chatStorage } from "../storage/ChatStorage.jsx";

export const deleteAllSyncBases = async () => {
  try {
    await chatStorage.deleteAllSyncBases();
  } catch (error) {
    console.error("Failed to drop the chats sync bases", error);
  }
};
