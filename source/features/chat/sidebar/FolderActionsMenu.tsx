import type { ChatRuntime } from "../ChatRuntimeContext.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.tsx";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { FolderPlusIcon } from "./FolderPlusIcon.tsx";
import { FolderMoveIcon } from "./FolderMoveIcon.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { Trans } from "@lingui/react";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { FolderMenuItem } from "../ui/FolderMenuItem.tsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.tsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.tsx";
import type { Folder } from "../../../shared/types";

interface FolderActionsMenuProps {
  resolvedSidebarTheme: string;
  onAddNewFolder?: () => void;
  chatRuntimeContext: ChatRuntime;
  onProjectSettingsClick?: (id: string) => void;
  folder: Folder;
  startEditing: () => void;
  onMoveToFolder?: (folder: Folder) => void;
  onDeleteFolder?: (folder: Folder) => void;
}

/** The menu with everything that can be done with a folder. */
export function FolderActionsMenu({
  resolvedSidebarTheme,
  onAddNewFolder,
  chatRuntimeContext,
  onProjectSettingsClick,
  folder,
  startEditing,
  onMoveToFolder,
  onDeleteFolder,
}: FolderActionsMenuProps) {
  return (
    <Dropdown position="relative" layout="inline" align="start">
      <FolderMenuTrigger
        data-element-id="chat-folder-menu-button"
        variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
        mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
        onClick={(event: any) => event.stopPropagation()}
      >
        <MoreVerticalIcon size="4" />
      </FolderMenuTrigger>
      <PopTransition>
        <FolderMenuPanel
          data-element-id="chat-folder-menu"
          modal={false}
          anchor="bottom end"
          className="ring-opacity-5"
        >
          <FolderMenuItem
            icon={FolderPlusIcon}
            data-element-id="chat-folder-new-subfolder-menu-item"
            onSelect={() => onAddNewFolder!()}
          >
            <Trans id="cD8LMQ" /* New Subfolder */ />
          </FolderMenuItem>
          {isChatFeatureEnabled(
            "useProjectSettings",
            chatRuntimeContext.serverHostConfig?.chatFeatures,
          ) ? (
            <FolderMenuItem
              icon={SettingsGearIcon}
              data-element-id="chat-folder-project-settings-menu-item"
              onSelect={() => onProjectSettingsClick!(folder.id)}
            >
              <Trans id="Wsk5pi" /* Project Settings */ />
            </FolderMenuItem>
          ) : null}
          <FolderMenuItem
            icon={EditPencilIcon}
            data-element-id="chat-folder-rename-menu-item"
            onSelect={() => startEditing()}
          >
            <Trans id="2wxgft" /* Rename */ />
          </FolderMenuItem>
          {onMoveToFolder ? (
            <FolderMenuItem
              icon={FolderMoveIcon}
              data-element-id="chat-folder-move-menu-item"
              onSelect={() => onMoveToFolder(folder)}
            >
              <Trans id="_DMBqC" /* Move To Folder */ />
            </FolderMenuItem>
          ) : null}
          <FolderMenuItem
            icon={TrashIcon}
            isDestructive
            data-element-id="chat-folder-delete-menu-item"
            onSelect={() => onDeleteFolder?.(folder)}
          >
            <Trans id="cnGeoo" /* Delete */ />
          </FolderMenuItem>
        </FolderMenuPanel>
      </PopTransition>
    </Dropdown>
  );
}
