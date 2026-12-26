import { SidebarSectionTitle } from "./SidebarSectionTitle.jsx";
import { EmptySidebarMessage } from "./SidebarMiddlePartElements.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { Box } from "../../../shared/ui/Box.jsx";
import { FolderCategorySection } from "./FolderCategorySection.jsx";

import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { SidebarThemeContainer } from "../../settings/SidebarThemeContainer.jsx";

import { DroppableArea } from "./DroppableArea.jsx";

import { asArray } from "../../../shared/utils/data.ts";
import { Trans } from "@lingui/react";

import { SortableFolderList } from "./SortableFolderList.jsx";

import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";

import { NoResultsSection } from "./NoResultsSection.jsx";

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
}) {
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
