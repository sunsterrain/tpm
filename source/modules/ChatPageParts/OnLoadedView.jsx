import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useExampleFilled, useFolderList2, ChatRuntimeContextApi, MountEffectHookApi, ChatUtilitiesApi, ExamplesFolderLocalizationApi, ExampleChatDataApi, StorageApi } from "../ChatPage.jsx";
export function OnLoadedView({
  onLoaded
}) {
  let [exampleFilled, setExampleFilled] = useExampleFilled(false),
    [folderList2, setFolderList2] = useFolderList2([]),
    i = (0, ChatRuntimeContextApi.s)(),
    {
      exampleChats
    } = i.serverHostConfig || {},
    {
      chatFeatures
    } = i.serverHostConfig;
  return (0, MountEffectHook)(() => {
    (0, ChatUtilitiesApi.isChatFeatureEnabled)("addExampleChats", chatFeatures) && setTimeout(async () => {
      try {
        if (exampleFilled) return;
        let date = new Date();
        folderList2.some(e => e.id === ChatUtilitiesApi.Hp) || setFolderList2(e => [{
          id: ChatUtilitiesApi.Hp,
          title: ExamplesFolderLocalizationApi.o,
          open: true,
          createdAt: date,
          updatedAt: date,
          syncedAt: null
        }, ...e].map((e, t) => ({
          ...e,
          order: t
        })));
        let l = (exampleChats?.length ? exampleChats : ExampleChatDataApi.default.chats).map(e => ({
          ...e,
          updatedAt: date,
          lastMessageCreatedAt: date,
          folderID: ChatUtilitiesApi.Hp
        }));
        await (0, StorageApi.T)().setMany(l.map(e => ["CHAT_" + e.chatID, e])), setExampleFilled(true), onLoaded && onLoaded();
      } catch (error) {
        console.error(error);
      }
    }, 0);
  }), null;
}
