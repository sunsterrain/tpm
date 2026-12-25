import { FolderCategorySection } from "./FolderCategorySection.jsx";

import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { SidebarThemeContainer } from "../../settings/SidebarThemeContainer.jsx";

import { DroppableArea } from "./DroppableArea.jsx";

import { asArray } from "../../../shared/utils/data.js";
import { Trans } from "@lingui/react";

import { SortableFolderList } from "./SortableFolderList.jsx";

import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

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
    <div
      data-element-id="sidebar-middle-part"
      className={
        "jsx-7078ffb922cb3c38 " +
        (joinClassNames(
          chatsLoaded ? "opacity-100" : "opacity-0",
          "overflow-y-auto overflow-x-hidden grow transition-opacity",
        ) || "")
      }
    >
      <SidebarThemeContainer>
        {!searchKeyword && viewArchivedChats ? (
          <>
            <button
              data-element-id="sidebar-archived-back-button"
              onClick={() => setViewArchivedChats(!viewArchivedChats)}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "rounded-lg cursor-default px-2 py-2 text-sm text-center mb-2 font-semibold w-full transition-colors flex items-center justify-center gap-1",
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white/70 hover:text-white"
                    : "text-slate-900/70 hover:text-slate-900 dark:text-white/70 dark:hover:text-white",
                ) || "")
              }
            >
              <ChevronLeftIcon className="inline-block w-3 h-3" />
              <span className="jsx-7078ffb922cb3c38">
                <Trans id="qn5Xo4" /* Back to active chats */ />
              </span>
            </button>
            <p
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "font-semibold px-2 py-2",
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white"
                    : "dark:text-slate-300 text-slate-900",
                ) || "")
              }
            >
              <Trans
                id="_KP5IY"
                /* {0} Archived chats */ values={{
                  0: getChats.length,
                }}
              />
            </p>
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
              <Paragraph className="jsx-7078ffb922cb3c38" scale="sm">
                <Trans id="Ev2r9A" /* No results */ />
              </Paragraph>
              <Paragraph className="jsx-7078ffb922cb3c38" scale="xs">
                <Trans
                  id="tSEkZI"
                  /* No result found for "{searchKeyword}" */ values={{
                    searchKeyword,
                  }}
                />
              </Paragraph>
            </NoResultsSection>
          ) : (
            <div
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  resolvedSidebarTheme === "always-dark"
                    ? "border-slate-900/20 text-white/70"
                    : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70",
                  "text-center space-y-1 flex flex-col items-center justify-center p-4 border-dashed border-2 rounded-lg mx-2 my-2",
                ) || "")
              }
            >
              <Paragraph className="jsx-7078ffb922cb3c38" scale="sm">
                <Trans id="nfEdoc" /* No chats yet */ />
              </Paragraph>
              <Paragraph className="jsx-7078ffb922cb3c38" scale="xs">
                <Trans id="zOYG6Z" /* Click the button above to start a new chat */ />
              </Paragraph>
            </div>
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
    </div>
  );
}
