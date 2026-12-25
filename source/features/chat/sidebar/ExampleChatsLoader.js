import { useMountEffect } from "../../../shared/hooks/useMountEffect.js";
import { useExampleFilled } from "../chatPreferences.js";
import { useFolderList } from "../history/chatListPreferences.js";
import { getAppStorage } from "../../../services/storage/Storage.js";
import ExampleChatData from "../history/ExampleChatData.js";
import { EXAMPLES_FOLDER_TITLE } from "../history/ExamplesFolderLocalization.js";
import { examplesFolderId } from "../history/chatList.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";

export function ExampleChatsLoader({ onLoaded }) {
  const [exampleFilled, setExampleFilled] = useExampleFilled(false);
  const [folderList, setFolderList] = useFolderList([]);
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
          const preparedChats = (
            exampleChats?.length ? exampleChats : ExampleChatData.chats
          ).map((exampleChat) => ({
            ...exampleChat,
            updatedAt: date,
            lastMessageCreatedAt: date,
            folderID: examplesFolderId,
          }));
          await getAppStorage().setMany(
            preparedChats.map((item) => ["CHAT_" + item.chatID, item]),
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
