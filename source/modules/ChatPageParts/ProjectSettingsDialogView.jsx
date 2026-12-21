import { useFolderList5 } from "../ChatPage.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { ProjectSettings } from "./ProjectSettings.jsx";
export function ProjectSettingsDialogView({
  currentOpenProjectSettingsPopup,
  setCurrentOpenProjectSettingsPopup,
}) {
  let [folderList5, setFolderList5] = useFolderList5([]),
    folder =
      currentOpenProjectSettingsPopup &&
      folderList5.find((item) => item.id === currentOpenProjectSettingsPopup),
    { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  return (
    <AppDialog
      data-element-id="project-settings-dialog"
      open={null !== currentOpenProjectSettingsPopup}
      setOpen={() => setCurrentOpenProjectSettingsPopup(null)}
      max2={true}
      showCloseButton={false}
    >
      {currentOpenProjectSettingsPopup ? (
        <ProjectSettings
          folder={folder}
          onSaved={({ title: title2, settings }) => {
            setFolderList5((previousFolderList5) =>
              previousFolderList5.map((item) =>
                item.id === folder.id
                  ? {
                      ...item,
                      title: title2,
                      settings,
                      updatedAt: new Date(),
                      syncedAt: null,
                    }
                  : item,
              ),
            );
            setCurrentOpenProjectSettingsPopup(null);
          }}
          showDynamicContextSection={isChatFeatureEnabled(
            "allowDynamicContext",
            chatFeatures,
          )}
          showMemorySection={isChatFeatureEnabled("useMemory", chatFeatures)}
        />
      ) : null}
    </AppDialog>
  );
}
