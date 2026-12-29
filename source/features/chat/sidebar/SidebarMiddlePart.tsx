import { SidebarSectionTitle } from "./SidebarSectionTitle.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Button } from "../../../shared/ui/Button.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { FolderCategorySection } from "./FolderCategorySection.tsx";

import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.tsx";
import { SidebarThemeContainer } from "../../settings/SidebarThemeContainer.tsx";

import { DroppableArea } from "./DroppableArea.tsx";

import { asArray } from "../../../shared/utils/data.ts";
import { Trans } from "@lingui/react";

import { SortableFolderList } from "./SortableFolderList.tsx";

import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Chat, Folder } from "../../../shared/types";
import type { ReactNode } from "react";

function EmptySidebarMessage({
  alwaysDark,
  ...props
}: Omit<StackProps, "alwaysDark"> & { alwaysDark: boolean }) {
  return (
    <Column
      align="center"
      justify="center"
      space="1"
      padding="4"
      rounded="lg"
      textAlign="center"
      mx="2"
      my="2"
      dashed
      sideLine="thick"
      className={
        alwaysDark
          ? "border-slate-900/20 text-white/70"
          : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70"
      }
      {...props}
    />
  );
}

function NoResultsSection(props: StackProps) {
  return <Stack space="1" extraClassName="text-gray-500" textAlign="center" my="2" {...props} />;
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
  renderFolder: (folder: Folder, index: number, array: any[]) => ReactNode;
  compactSidebarLine: boolean;
  renderFolderChildren: (folderID: string, depth: number) => ReactNode;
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
  renderFolder,
  compactSidebarLine,
  renderFolderChildren,
}: SidebarMiddlePartProps) {
  return (
    <Box
      data-element-id="sidebar-middle-part"
      overflow="yAuto"
      transition="opacity"
      growToFill
      overflowX="hidden"
      opacity={chatsLoaded ? "full" : "none"}
    >
      <SidebarThemeContainer>
        {!searchKeyword && viewArchivedChats ? (
          <>
            <Button
              data-element-id="sidebar-archived-back-button"
              onClick={() => setViewArchivedChats(!viewArchivedChats)}
              layout="rowCenter"
              padding="slim"
              rounded="lg"
              weight="semibold"
              gap="1"
              fullWidth
              transition="colors"
              scale="sm"
              align="center"
              cursor="default"
              mb="2"
              tone={
                resolvedSidebarTheme === "always-dark" ? "whiteMuted" : "slate-900/70 | white/70"
              }
              hoverTone={resolvedSidebarTheme === "always-dark" ? "white" : "strong"}
            >
              <ChevronLeftIcon size="3" inlineBlock />
              <span>
                <Trans id="qn5Xo4" /* Back to active chats */ />
              </span>
            </Button>
            <SidebarSectionTitle as="p" py="2" alwaysDark={resolvedSidebarTheme === "always-dark"}>
              <Trans
                id="_KP5IY"
                /* {0} Archived chats */ values={{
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
            <NoResultsSection>
              <Paragraph scale="sm">
                <Trans id="Ev2r9A" /* No results */ />
              </Paragraph>
              <Paragraph scale="xs">
                <Trans
                  id="tSEkZI"
                  /* No result found for "{searchKeyword}" */ values={{
                    searchKeyword,
                  }}
                />
              </Paragraph>
            </NoResultsSection>
          ) : (
            <EmptySidebarMessage alwaysDark={resolvedSidebarTheme === "always-dark"}>
              <Paragraph scale="sm">
                <Trans id="nfEdoc" /* No chats yet */ />
              </Paragraph>
              <Paragraph scale="xs">
                <Trans id="zOYG6Z" /* Click the button above to start a new chat */ />
              </Paragraph>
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
                .map(renderFolder)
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
            {renderFolderChildren("ROOT", 0)}
          </DroppableArea>
        </SortableFolderList>
      </SidebarThemeContainer>
    </Box>
  );
}
