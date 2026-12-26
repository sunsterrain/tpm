import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { FolderPlusIcon } from "./FolderPlusIcon.jsx";
import { FolderMoveIcon } from "./FolderMoveIcon.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { Trans } from "@lingui/react";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { FolderMenuItem } from "../ui/FolderMenuItem.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.jsx";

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
}) {
  return (
    <Dropdown position="relative" layout="inline" align="start">
      <FolderMenuTrigger
        data-element-id="chat-folder-menu-button"
        variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
        mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
        onClick={(event) => event.stopPropagation()}
      >
        <MoreVerticalIcon className="w-4 h-4" />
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
            onSelect={() => onAddNewFolder()}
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
              onSelect={() => onProjectSettingsClick(folder.id)}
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
