import { useMountEffect } from "../../../shared/hooks/useMountEffect.ts";
import { useExampleFilled } from "../chatPreferences.ts";
import { useFolderList } from "../history/chatListPreferences.ts";
import { getAppStorage } from "../../../services/storage/Storage.ts";
import ExampleChatData from "../history/ExampleChatData.ts";
import { EXAMPLES_FOLDER_TITLE } from "../history/ExamplesFolderLocalization.ts";
import { examplesFolderId } from "../history/chatList.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import type { Folder } from "../../../shared/types";

export function ExampleChatsLoader({ onLoaded }: { onLoaded: () => void }) {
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
          if (!folderList.some((folder: Folder) => folder.id === examplesFolderId)) {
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
          const preparedChats = (exampleChats?.length ? exampleChats : ExampleChatData.chats).map(
            (exampleChat: any) => ({
              ...exampleChat,
              updatedAt: date,
              lastMessageCreatedAt: date,
              folderID: examplesFolderId,
            }),
          );
          await getAppStorage().setMany(
            preparedChats.map((item: any) => ["CHAT_" + item.chatID, item]),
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
