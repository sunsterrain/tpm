import type { ReactNode } from "react";
import { useFolderList } from "../history/chatListPreferences.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { ProjectSettings } from "./ProjectSettings.tsx";
import type { Folder, PluginSettingDefinition } from "../../../shared/types";

interface ProjectSettingsDialogProps {
  currentOpenProjectSettingsPopup: any;
  setCurrentOpenProjectSettingsPopup: (value: null) => void;
}

export function ProjectSettingsDialog({
  currentOpenProjectSettingsPopup,
  setCurrentOpenProjectSettingsPopup,
}: ProjectSettingsDialogProps) {
  const [folderList, setFolderList] = useFolderList([]);
  const folder =
    currentOpenProjectSettingsPopup &&
    folderList.find((folder: Folder) => folder.id === currentOpenProjectSettingsPopup);
  const { chatFeatures } = useChatRuntimeContext().serverHostConfig;
  return (
    <AppDialog
      data-element-id="project-settings-dialog"
      open={currentOpenProjectSettingsPopup !== null}
      setOpen={() => setCurrentOpenProjectSettingsPopup(null)}
      size="5xl"
      showCloseButton={false}
    >
      {currentOpenProjectSettingsPopup ? (
        <ProjectSettings
          folder={folder}
          onSaved={({ title, settings }: { title: ReactNode; settings: PluginSettingDefinition[] }) => {
            setFolderList((previousFolderList: any[]) =>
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
          showDynamicContextSection={isChatFeatureEnabled("allowDynamicContext", chatFeatures)}
          showMemorySection={isChatFeatureEnabled("useMemory", chatFeatures)}
        />
      ) : null}
    </AppDialog>
  );
}
