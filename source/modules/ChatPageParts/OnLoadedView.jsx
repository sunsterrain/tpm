import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useExampleFilled, useFolderList2 } from "../ChatPage.jsx";
import { getAppStorage } from "../Storage.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import { EXAMPLES_FOLDER_TITLE } from "../chat/ExamplesFolderLocalization.jsx";
import { isChatFeatureEnabled, examplesFolderId } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
export function OnLoadedView({ onLoaded }) {
  let [exampleFilled, setExampleFilled] = useExampleFilled(false),
    [folderList2, setFolderList2] = useFolderList2([]),
    chatRuntimeContext = useChatRuntimeContext(),
    { exampleChats } = chatRuntimeContext.serverHostConfig || {},
    { chatFeatures } = chatRuntimeContext.serverHostConfig;
  (0, MountEffectHook)(() => {
    isChatFeatureEnabled("addExampleChats", chatFeatures) &&
      setTimeout(async () => {
        try {
          if (exampleFilled) return;
          let date = new Date();
          folderList2.some((item) => item.id === examplesFolderId) ||
            setFolderList2((previousFolderList2) =>
              [
                {
                  id: examplesFolderId,
                  title: EXAMPLES_FOLDER_TITLE,
                  open: true,
                  createdAt: date,
                  updatedAt: date,
                  syncedAt: null,
                },
                ...previousFolderList2,
              ].map((item, index) => ({
                ...item,
                order: index,
              })),
            );
          let mapped = (
            exampleChats?.length ? exampleChats : ExampleChatData.chats
          ).map((item) => ({
            ...item,
            updatedAt: date,
            lastMessageCreatedAt: date,
            folderID: examplesFolderId,
          }));
          await getAppStorage().setMany(
            mapped.map((item) => ["CHAT_" + item.chatID, item]),
          );
          setExampleFilled(true);
          onLoaded && onLoaded();
        } catch (error) {
          console.error(error);
        }
      }, 0);
  });
  return null;
}
