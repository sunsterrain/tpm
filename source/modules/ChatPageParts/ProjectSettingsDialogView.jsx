import { useFolderList5, ChatRuntimeContextApi, DialogApi, ChatUtilitiesApi } from "../ChatPage.jsx";
import { ProjectSettings } from "./ProjectSettings.jsx";
export function ProjectSettingsDialogView({
  currentOpenProjectSettingsPopup,
  setCurrentOpenProjectSettingsPopup
}) {
  let [folderList5, setFolderList5] = useFolderList5([]),
    n = currentOpenProjectSettingsPopup && folderList5.find(t => t.id === currentOpenProjectSettingsPopup),
    {
      chatFeatures
    } = (0, ChatRuntimeContextApi.s)().serverHostConfig;
  return <DialogApi.f data-element-id={"project-settings-dialog"} open={null !== currentOpenProjectSettingsPopup} setOpen={() => setCurrentOpenProjectSettingsPopup(null)} max2={true} showCloseButton={false}>
      {currentOpenProjectSettingsPopup ? <ProjectSettings folder={n} onSaved={({
      title: title2,
      settings
    }) => {
      setFolderList5(t => t.map(t => t.id === n.id ? {
        ...t,
        title: title2,
        settings,
        updatedAt: new Date(),
        syncedAt: null
      } : t)), setCurrentOpenProjectSettingsPopup(null);
    }} showDynamicContextSection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("allowDynamicContext", chatFeatures)} showMemorySection={(0, ChatUtilitiesApi.isChatFeatureEnabled)("useMemory", chatFeatures)} /> : null}
    </DialogApi.f>;
}
