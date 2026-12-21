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
    i = useChatRuntimeContext(),
    { exampleChats } = i.serverHostConfig || {},
    { chatFeatures } = i.serverHostConfig;
  (0, MountEffectHook)(() => {
    isChatFeatureEnabled("addExampleChats", chatFeatures) &&
      setTimeout(async () => {
        try {
          if (exampleFilled) return;
          let date = new Date();
          folderList2.some((e) => e.id === examplesFolderId) ||
            setFolderList2((e) =>
              [
                {
                  id: examplesFolderId,
                  title: EXAMPLES_FOLDER_TITLE,
                  open: true,
                  createdAt: date,
                  updatedAt: date,
                  syncedAt: null,
                },
                ...e,
              ].map((e, t) => ({
                ...e,
                order: t,
              })),
            );
          let l = (
            exampleChats?.length ? exampleChats : ExampleChatData.chats
          ).map((e) => ({
            ...e,
            updatedAt: date,
            lastMessageCreatedAt: date,
            folderID: examplesFolderId,
          }));
          await getAppStorage().setMany(l.map((e) => ["CHAT_" + e.chatID, e]));
          setExampleFilled(true);
          onLoaded && onLoaded();
        } catch (error) {
          console.error(error);
        }
      }, 0);
  });
  return null;
}
