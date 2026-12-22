import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useExampleFilled, useFolderList2 } from "../ChatPage.jsx";
import { getAppStorage } from "../Storage.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import { EXAMPLES_FOLDER_TITLE } from "../chat/ExamplesFolderLocalization.jsx";
import { isChatFeatureEnabled, examplesFolderId } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
export function ExampleChatsLoader({ onLoaded }) {
  const [exampleFilled, setExampleFilled] = useExampleFilled(false);
  const [folderList, setFolderList] = useFolderList2([]);
  const chatRuntimeContext = useChatRuntimeContext();
  const { exampleChats } = chatRuntimeContext.serverHostConfig || {};
  const { chatFeatures } = chatRuntimeContext.serverHostConfig;
  useMountEffect(() => {
    if (isChatFeatureEnabled("addExampleChats", chatFeatures)) {
      setTimeout(async () => {
        try {
          if (exampleFilled) return;
          const date = new Date();
          if (!folderList.some((folder) => folder.id === examplesFolderId)) {
            setFolderList((previousFolderList) =>
              [
                {
                  id: examplesFolderId,
                  title: EXAMPLES_FOLDER_TITLE,
                  open: true,
                  createdAt: date,
                  updatedAt: date,
                  syncedAt: null,
                },
                ...previousFolderList,
              ].map((item, index) => ({
                ...item,
                order: index,
              })),
            );
          }
          const mapped = (
            exampleChats?.length ? exampleChats : ExampleChatData.chats
          ).map((exampleChat) => ({
            ...exampleChat,
            updatedAt: date,
            lastMessageCreatedAt: date,
            folderID: examplesFolderId,
          }));
          await getAppStorage().setMany(
            mapped.map((item) => ["CHAT_" + item.chatID, item]),
          );
          setExampleFilled(true);
          if (onLoaded) {
            onLoaded();
          }
        } catch (error) {
          console.error(error);
        }
      }, 0);
    }
  });
  return null;
}
