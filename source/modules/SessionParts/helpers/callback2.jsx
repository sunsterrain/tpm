import { chatStorage } from "../../ChatStorage.jsx";
export let callback2 = async () => {
  try {
    await chatStorage.deleteAllSyncBases();
  } catch (error) {
    console.error("Failed to drop the chats sync bases", error);
  }
};
