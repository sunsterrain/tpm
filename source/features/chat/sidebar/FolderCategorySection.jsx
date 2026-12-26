import { tooltip } from "../../../shared/ui/tooltip.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";
import { Trans } from "@lingui/react";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import { FolderPlusIcon } from "./FolderPlusIcon.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { FolderMenuItem } from "../ui/FolderMenuItem.jsx";
import { asArray } from "../../../shared/utils/data.js";
import { ExpandVerticalIcon } from "../../../shared/icons/ExpandVerticalIcon.jsx";
import { CollapseVerticalIcon } from "../../../shared/icons/CollapseVerticalIcon.jsx";

export function FolderCategorySection({
  setFolderCategoryExpanded,
  resolvedSidebarTheme,
  folderCategoryExpanded,
  visibleFolders,
  setFolderList,
  setNewFolderIDs,
  folderList,
  setSavedFolderOpenState,
}) {
  const setAllFoldersOpen = (isOpen) => {
    const openStates = Object.fromEntries(asArray(folderList).map((folder) => [folder.id, isOpen]));
    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
      ...previousSavedFolderOpenState,
      ...openStates,
    }));
  };
  return (
    <div
      onClick={() => {
        setFolderCategoryExpanded(
          (previousFolderCategoryExpanded) => !previousFolderCategoryExpanded,
        );
      }}
      data-element-id="folders-category-toggle-button"
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? "sm:hover:bg-white/10 sm:active:bg-white/15"
          : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15",
        "flex items-center justify-between pe-0.5 rounded-lg",
      )}
    >
      <span
        className={joinClassNames(
          "cursor-default font-semibold text-sm px-2 py-2.5 flex items-center justify-start gap-2",
          resolvedSidebarTheme === "always-dark"
            ? "text-white"
            : "dark:text-slate-300 text-slate-900",
        )}
      >
        {folderCategoryExpanded ? (
          <ChevronDownIcon className="w-3 h-3" />
        ) : (
          <ChevronRightIcon className="w-3 h-3" />
        )}
        <span>
          <Trans id="HSh8u_" /* Folders */ />
        </span>
        <span
          className={joinClassNames(
            resolvedSidebarTheme === "always-dark"
              ? "text-white/70 bg-white/10"
              : "text-slate-900/70 bg-slate-900/10 dark:text-white/70 dark:bg-white/10",
            "whitespace-nowrap text-xs h-4 px-1 rounded-full flex items-center justify-center",
          )}
        >
          {visibleFolders.filter((folder) => !folder.parentID).length}
        </span>
      </span>
      <CenteredRow px="2" gap="2">
        <SidebarThemedIconButton
          onClick={(event) => {
            event.stopPropagation();
            setFolderCategoryExpanded(true);
            const folderID = "fo-" + uuidv4();
            setFolderList((previousFolderList) => {
              const orderedFolders = [...previousFolderList].sort(
                (left, right) => (left.order || 0) - (right.order || 0),
              );
              return [
                {
                  id: folderID,
                  title: i18n._({
                    id: "-VXUp8" /* New Project */,
                  }),
                  createdAt: new Date(),
                  updatedAt: new Date(),
                  syncedAt: null,
                },
                ...orderedFolders,
              ].map((item, index) => ({
                ...item,
                order: index,
              }));
            });
            setFolderCategoryExpanded(true);
            setNewFolderIDs((previousNewFolderIDs) => new Set([...previousNewFolderIDs, folderID]));
          }}
          data-element-id="create-new-folder"
          {...tooltip(
            i18n._({
              id: "LVG0PJ" /* Create new folder */,
            }),
          )}
          icon={FolderPlusIcon}
          size="small"
          aria-label={i18n._({
            id: "LVG0PJ" /* Create new folder */,
          })}
        />
        <Dropdown position="relative" layout="inline" align="start">
          <FolderMenuTrigger
            data-element-id="sidebar-folders-menu-button"
            aria-label={i18n._({
              id: "oQ_KtC" /* Folder actions */,
            })}
            variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
            mutedText={resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"}
            className="group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto"
            onClick={(event) => event.stopPropagation()}
          >
            <MoreVerticalIcon className="w-4 h-4" />
          </FolderMenuTrigger>
          <PopTransition>
            <FolderMenuPanel
              data-element-id="sidebar-folders-menu"
              modal={false}
              anchor="bottom end"
              className="ring-opacity-5"
            >
              <FolderMenuItem
                icon={ExpandVerticalIcon}
                data-element-id="sidebar-folders-expand-all-menu-item"
                onSelect={() => setAllFoldersOpen(true)}
              >
                <Trans id="OlAl5i" /* Expand all */ />
              </FolderMenuItem>
              <FolderMenuItem
                icon={CollapseVerticalIcon}
                data-element-id="sidebar-folders-collapse-all-menu-item"
                onSelect={() => setAllFoldersOpen(false)}
              >
                <Trans id="qvWGzP" /* Collapse all */ />
              </FolderMenuItem>
            </FolderMenuPanel>
          </PopTransition>
        </Dropdown>
      </CenteredRow>
    </div>
  );
}
