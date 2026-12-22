import { chatStorage } from "../../ChatStorage.jsx";
let deleteAllSyncBases = async () => {
  try {
    await chatStorage.deleteAllSyncBases();
  } catch (error) {
    console.error("Failed to drop the chats sync bases", error);
  }
};
export { deleteAllSyncBases };
