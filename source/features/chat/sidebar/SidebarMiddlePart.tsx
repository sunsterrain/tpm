import type { ComponentProps } from "react";
import {
  SidebarFolder,
  SidebarFolderChats,
  type SidebarFolderListProps,
} from "./SidebarFolder.tsx";
import { SidebarSectionTitle } from "./SidebarSectionTitle.tsx";

import { Button } from "../../../shared/ui/Button.tsx";

import { FolderCategorySection } from "./FolderCategorySection.tsx";

import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";
import { SidebarThemeContainer } from "../../settings/SidebarThemeContainer.tsx";

import { DroppableArea } from "./DroppableArea.tsx";

import { asArray } from "../../../shared/utils/data.ts";
import { Trans } from "@lingui/react";

import { SortableFolderList } from "./SortableFolderList.tsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import type { Chat, Folder } from "../../../shared/types";

function EmptySidebarMessage({
  alwaysDark,
  ...props
}: Omit<ComponentProps<"div">, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <div
      className={`flex flex-col items-center justify-center space-y-1 p-4 rounded-lg text-center mx-2 my-2 border-dashed border-2 ${
        alwaysDark
          ? "border-slate-900/20 text-white/70"
          : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70"
      }`}
      {...props}
    />
  );
}

interface SidebarMiddlePartProps {
  chatsLoaded: boolean;
  searchKeyword: string;
  viewArchivedChats: any;
  setViewArchivedChats: (value: boolean) => void;
  resolvedSidebarTheme: string;
  getChats: Chat[];
  visibleFolders: Folder[];
  setFolderCategoryExpanded: (
    nextStateOrUpdater: boolean | ((previousFolderCategoryExpanded: boolean) => boolean),
  ) => void;
  folderCategoryExpanded: boolean;
  setFolderList: (nextFolderList: (previousFolderList: any) => any[]) => void;
  setNewFolderIDs: (next: any) => void;
  folderList: unknown[];
  setSavedFolderOpenState: (
    nextStateOrUpdater:
      | ((previousSavedFolderOpenState: any) => any)
      | ((previousFolderOpenState: any) => any),
  ) => void;
  filteredChats: Chat[];
  moveChatsToFolder: (value: any[], value2: any) => void;
  folderListProps: SidebarFolderListProps;
  compactSidebarLine: boolean;
}

export function SidebarMiddlePart({
  chatsLoaded,
  searchKeyword,
  viewArchivedChats,
  setViewArchivedChats,
  resolvedSidebarTheme,
  getChats,
  visibleFolders,
  setFolderCategoryExpanded,
  folderCategoryExpanded,
  setFolderList,
  setNewFolderIDs,
  folderList,
  setSavedFolderOpenState,
  filteredChats,
  moveChatsToFolder,
  folderListProps,
  compactSidebarLine,
}: SidebarMiddlePartProps) {
  return (
    <div
      data-element-id="sidebar-middle-part"
      className={`overflow-y-auto transition-opacity grow overflow-x-hidden ${chatsLoaded ? "opacity-100" : "opacity-0"}`}
    >
      <SidebarThemeContainer>
        {!searchKeyword && viewArchivedChats ? (
          <>
            <Button
              data-element-id="sidebar-archived-back-button"
              onClick={() => setViewArchivedChats(!viewArchivedChats)}
              className={`flex items-center justify-center px-2 py-2 rounded-lg font-semibold gap-1 w-full transition-colors text-sm text-center cursor-default mb-2 ${resolvedSidebarTheme === "always-dark" ? "text-white/70" : "text-slate-900/70 dark:text-white/70"} ${resolvedSidebarTheme === "always-dark" ? "hover:text-white" : "hover:text-slate-900 dark:hover:text-white"}`}
            >
              <ChevronLeftIcon className="w-3 h-3 inline-block" />
              <span>
                <Trans id="Back to active chats" />
              </span>
            </Button>
            <SidebarSectionTitle
              as="p"
              className="py-2"
              alwaysDark={resolvedSidebarTheme === "always-dark"}
            >
              <Trans
                id="{0, plural, one {# Archived chat} other {# Archived chats}}"
                values={{
                  0: getChats.length,
                }}
              />
            </SidebarSectionTitle>
          </>
        ) : null}
        {!(viewArchivedChats && visibleFolders.length === 0) && (
          <FolderCategorySection
            setFolderCategoryExpanded={setFolderCategoryExpanded}
            resolvedSidebarTheme={resolvedSidebarTheme}
            folderCategoryExpanded={folderCategoryExpanded}
            visibleFolders={visibleFolders}
            setFolderList={setFolderList}
            setNewFolderIDs={setNewFolderIDs}
            folderList={folderList}
            setSavedFolderOpenState={setSavedFolderOpenState}
          />
        )}
        {filteredChats.length === 0 && asArray(folderList).length === 0 ? (
          searchKeyword ? (
            <div className="space-y-1 text-gray-500 text-center my-2">
              <p className="text-sm">
                <Trans id="No results" />
              </p>
              <p className="text-xs">
                <Trans
                  id={'No result found for "{searchKeyword}"'}
                  values={{
                    searchKeyword,
                  }}
                />
              </p>
            </div>
          ) : (
            <EmptySidebarMessage alwaysDark={resolvedSidebarTheme === "always-dark"}>
              <p className="text-sm">
                <Trans id="No chats yet" />
              </p>
              <p className="text-xs">
                <Trans id="Click the button above to start a new chat" />
              </p>
            </EmptySidebarMessage>
          )
        ) : null}
        <SortableFolderList
          setFolderOpenState={setSavedFolderOpenState}
          setFolderList={setFolderList}
          moveChatsToFolder={moveChatsToFolder}
        >
          {folderCategoryExpanded
            ? visibleFolders
                .filter(
                  (folder) =>
                    !folder.parentID ||
                    !visibleFolders.some((visibleFolder) => visibleFolder.id === folder.parentID),
                )
                .map((folder) => (
                  <SidebarFolder key={folder.id} folder={folder} {...folderListProps} />
                ))
            : null}
          <DroppableArea
            id="ROOT"
            data={{
              folderID: "ROOT",
              position: "inside",
              depth: -1,
            }}
            className={joinClassNames(
              "min-h-[40px] flex-1",
              compactSidebarLine ? "" : "space-y-2 mt-2",
            )}
          >
            <SidebarFolderChats folderID="ROOT" depth={0} {...folderListProps} />
          </DroppableArea>
        </SortableFolderList>
      </SidebarThemeContainer>
    </div>
  );
}
