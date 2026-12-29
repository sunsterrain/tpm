import { Menu } from "@headlessui/react";
import type { Folder } from "../../../shared/types";
import { SidebarSectionTitle } from "./SidebarSectionTitle.tsx";

import type { ComponentProps } from "react";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.tsx";
import { Trans } from "@lingui/react";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { v4 as uuidv4 } from "uuid";
import { i18n } from "@lingui/core";
import { FolderPlusIcon } from "./FolderPlusIcon.tsx";
import { FolderMenuTrigger } from "../ui/FolderMenuTrigger.tsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.tsx";
import { FolderMenuItem } from "../ui/FolderMenuItem.tsx";
import { asArray } from "../../../shared/utils/data.ts";
import { ExpandVerticalIcon } from "../../../shared/icons/ExpandVerticalIcon.tsx";
import { CollapseVerticalIcon } from "../../../shared/icons/CollapseVerticalIcon.tsx";

type FolderCategoryHeaderProps = Omit<ComponentProps<"div">, "alwaysDark"> & {
  alwaysDark: boolean;
};

function FolderCategoryHeader({ alwaysDark, ...props }: FolderCategoryHeaderProps) {
  return (
    <div
      className={`flex items-center justify-between rounded-lg pe-0.5 ${
        alwaysDark
          ? "sm:hover:bg-white/10 sm:active:bg-white/15"
          : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15"
      }`}
      {...props}
    />
  );
}

interface FolderCategorySectionProps {
  setFolderCategoryExpanded: (
    nextStateOrUpdater: ((previousFolderCategoryExpanded: boolean) => boolean) | boolean,
  ) => void;
  resolvedSidebarTheme: string;
  folderCategoryExpanded: boolean;
  visibleFolders: Folder[];
  setFolderList: (nextFolderList: (previousFolderList: any) => any[]) => void;
  setNewFolderIDs: (value: (previousNewFolderIDs: string[]) => Set<string>) => void;
  folderList: unknown[];
  setSavedFolderOpenState: (nextStateOrUpdater: (previousSavedFolderOpenState: any) => any) => void;
}

export function FolderCategorySection({
  setFolderCategoryExpanded,
  resolvedSidebarTheme,
  folderCategoryExpanded,
  visibleFolders,
  setFolderList,
  setNewFolderIDs,
  folderList,
  setSavedFolderOpenState,
}: FolderCategorySectionProps) {
  const setAllFoldersOpen = (isOpen: boolean) => {
    const openStates = Object.fromEntries(
      asArray(folderList).map((folder: any) => [folder.id, isOpen]),
    );
    setSavedFolderOpenState((previousSavedFolderOpenState) => ({
      ...previousSavedFolderOpenState,
      ...openStates,
    }));
  };
  return (
    <FolderCategoryHeader
      onClick={() => {
        setFolderCategoryExpanded(
          (previousFolderCategoryExpanded) => !previousFolderCategoryExpanded,
        );
      }}
      data-element-id="folders-category-toggle-button"
      alwaysDark={resolvedSidebarTheme === "always-dark"}
    >
      <SidebarSectionTitle
        className="flex items-center justify-start text-sm gap-2 py-2.5 cursor-default"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
      >
        {folderCategoryExpanded ? (
          <ChevronDownIcon className="w-3 h-3" />
        ) : (
          <ChevronRightIcon className="w-3 h-3" />
        )}
        <span>
          <Trans id="Folders" />
        </span>
        <span
          className={`flex items-center text-xs whitespace-nowrap rounded-full px-1 h-4 justify-center ${resolvedSidebarTheme === "always-dark" ? "text-white/70" : "text-slate-900/70 dark:text-white/70"} ${resolvedSidebarTheme === "always-dark" ? "bg-white/10" : "bg-slate-900/10 dark:bg-white/10"}`}
        >
          {visibleFolders.filter((folder) => !folder.parentID).length}
        </span>
      </SidebarSectionTitle>
      <div className="flex items-center justify-center px-2 gap-2">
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
                  title: i18n._("New Project"),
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
          {...tooltip(i18n._("Create new folder"))}
          icon={FolderPlusIcon}
          size="small"
          aria-label={i18n._("Create new folder")}
        />
        <Menu as="div" className="relative inline-block text-start">
          <FolderMenuTrigger
            data-element-id="sidebar-folders-menu-button"
            aria-label={i18n._("Folder actions")}
            variant={resolvedSidebarTheme === "always-dark" ? "sidebarDark" : "sidebar"}
            className={`group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto ${resolvedSidebarTheme === "always-dark" ? "disabled:text-neutral-400" : "disabled:text-neutral-50 dark:disabled:text-neutral-400"}`}
            onClick={(event: any) => event.stopPropagation()}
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
                <Trans id="Expand all" />
              </FolderMenuItem>
              <FolderMenuItem
                icon={CollapseVerticalIcon}
                data-element-id="sidebar-folders-collapse-all-menu-item"
                onSelect={() => setAllFoldersOpen(false)}
              >
                <Trans id="Collapse all" />
              </FolderMenuItem>
            </FolderMenuPanel>
          </PopTransition>
        </Menu>
      </div>
    </FolderCategoryHeader>
  );
}
