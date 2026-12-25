import { useFolderList } from "../history/chatListPreferences.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { ProjectSettings } from "./ProjectSettings.jsx";

export function ProjectSettingsDialog({
  currentOpenProjectSettingsPopup,
  setCurrentOpenProjectSettingsPopup,
}) {
  const [folderList, setFolderList] = useFolderList([]);
  const folder =
    currentOpenProjectSettingsPopup &&
    folderList.find((folder) => folder.id === currentOpenProjectSettingsPopup);
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  return (
    <AppDialog
      data-element-id="project-settings-dialog"
      open={currentOpenProjectSettingsPopup !== null}
      setOpen={() => setCurrentOpenProjectSettingsPopup(null)}
      fiveXlWide={true}
      showCloseButton={false}
    >
      {currentOpenProjectSettingsPopup ? (
        <ProjectSettings
          folder={folder}
          onSaved={({ title, settings }) => {
            setFolderList((previousFolderList) =>
              previousFolderList.map((previousFolder) =>
                previousFolder.id === folder.id
                  ? {
                      ...previousFolder,
                      title,
                      settings,
                      updatedAt: new Date(),
                      syncedAt: null,
                    }
                  : previousFolder,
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
