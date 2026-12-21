import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useExampleFilled, useFolderList2 } from "../ChatPage.jsx";
import { Storage_T } from "../Storage.jsx";
import ExampleChatData from "../data/ExampleChatData.jsx";
import { o as ExamplesFolderLocalization_o } from "../chat/ExamplesFolderLocalization.jsx";
import { isChatFeatureEnabled, examplesFolderId } from "../ChatUtilities.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
export function OnLoadedView({
  onLoaded
}) {
  let [exampleFilled, setExampleFilled] = useExampleFilled(false),
    [folderList2, setFolderList2] = useFolderList2([]),
    i = ChatRuntimeContext_s(),
    {
      exampleChats
    } = i.serverHostConfig || {},
    {
      chatFeatures
    } = i.serverHostConfig;
  return (0, MountEffectHook)(() => {
    isChatFeatureEnabled("addExampleChats", chatFeatures) && setTimeout(async () => {
      try {
        if (exampleFilled) return;
        let date = new Date();
        folderList2.some(e => e.id === examplesFolderId) || setFolderList2(e => [{
          id: examplesFolderId,
          title: ExamplesFolderLocalization_o,
          open: true,
          createdAt: date,
          updatedAt: date,
          syncedAt: null
        }, ...e].map((e, t) => ({
          ...e,
          order: t
        })));
        let l = (exampleChats?.length ? exampleChats : ExampleChatData.chats).map(e => ({
          ...e,
          updatedAt: date,
          lastMessageCreatedAt: date,
          folderID: examplesFolderId
        }));
        await Storage_T().setMany(l.map(e => ["CHAT_" + e.chatID, e])), setExampleFilled(true), onLoaded && onLoaded();
      } catch (error) {
        console.error(error);
      }
    }, 0);
  }), null;
}
