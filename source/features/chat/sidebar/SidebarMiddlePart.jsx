import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { ChevronRightIcon } from "../../../shared/icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ChevronLeftIcon } from "../../../shared/icons/ChevronLeftIcon.jsx";
import { SidebarThemeContainer } from "../../settings/SidebarThemeContainer.jsx";
import { FolderPlusIcon } from "./FolderPlusIcon.jsx";
import { ExpandVerticalIcon } from "../../../shared/icons/ExpandVerticalIcon.jsx";
import { CollapseVerticalIcon } from "../../../shared/icons/CollapseVerticalIcon.jsx";
import { DroppableArea } from "./DroppableArea.jsx";
import { v4 as uuidv4 } from "uuid";
import { SidebarThemedIconButton } from "../../../shared/ui/SidebarIconButton.jsx";
import { asArray } from "../../../shared/utils/data.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { SetFolderOpenStateSetFolderList } from "./SetFolderOpenStateSetFolderList.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { FolderMenuTrigger } from "../../../shared/ui/buttons/FolderMenuTrigger.jsx";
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
          <div
            onClick={() => {
              setFolderCategoryExpanded(
                (previousFolderCategoryExpanded) =>
                  !previousFolderCategoryExpanded,
              );
            }}
            data-element-id="folders-category-toggle-button"
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames(
                resolvedSidebarTheme === "always-dark"
                  ? "sm:hover:bg-white/10 sm:active:bg-white/15"
                  : "sm:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:sm:hover:bg-white/10 dark:sm:active:bg-white/15",
                "flex items-center justify-between pe-0.5 rounded-lg",
              ) || "")
            }
          >
            <span
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "cursor-default font-semibold text-sm px-2 py-2.5 flex items-center justify-start gap-2",
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white"
                    : "dark:text-slate-300 text-slate-900",
                ) || "")
              }
            >
              {folderCategoryExpanded ? (
                <ChevronDownIcon className="w-3 h-3" />
              ) : (
                <ChevronRightIcon className="w-3 h-3" />
              )}
              <span className="jsx-7078ffb922cb3c38">
                <Trans id="HSh8u_" /* Folders */ />
              </span>
              <span
                className={
                  "jsx-7078ffb922cb3c38 " +
                  (joinClassNames(
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70 bg-white/10"
                      : "text-slate-900/70 bg-slate-900/10 dark:text-white/70 dark:bg-white/10",
                    "whitespace-nowrap text-xs h-4 px-1 rounded-full flex items-center justify-center",
                  ) || "")
                }
              >
                {visibleFolders.filter((folder) => !folder.parentID).length}
              </span>
            </span>
            <CenteredRow className="jsx-7078ffb922cb3c38" px="2" gap="2">
              <SidebarThemedIconButton
                onClick={(event) => {
                  event.stopPropagation();
                  setFolderCategoryExpanded(true);
                  const text = "fo-" + uuidv4();
                  setFolderList((previousFolderList) => {
                    const sorted = [...previousFolderList].sort(
                      (left, right) => (left.order || 0) - (right.order || 0),
                    );
                    return [
                      {
                        id: text,
                        title: i18n._({
                          id: "-VXUp8" /* New Project */,
                        }),
                        createdAt: new Date(),
                        updatedAt: new Date(),
                        syncedAt: null,
                      },
                      ...sorted,
                    ].map((item, index) => ({
                      ...item,
                      order: index,
                    }));
                  });
                  setFolderCategoryExpanded(true);
                  setNewFolderIDs(
                    (previousNewFolderIDs) =>
                      new Set([...previousNewFolderIDs, text]),
                  );
                }}
                data-element-id="create-new-folder"
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "LVG0PJ" /* Create new folder */,
                })}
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
                  variant={
                    resolvedSidebarTheme === "always-dark"
                      ? "sidebarDark"
                      : "sidebar"
                  }
                  mutedText={
                    resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"
                  }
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
                    <MenuItem>
                      <button
                        data-element-id="sidebar-folders-expand-all-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          const mapped = asArray(folderList).map(
                            (folder) => folder.id,
                          );
                          const options = {};
                          mapped.forEach((item) => {
                            options[item] = true;
                          });
                          setSavedFolderOpenState(
                            (previousSavedFolderOpenState) => ({
                              ...previousSavedFolderOpenState,
                              ...options,
                            }),
                          );
                        }}
                        className={
                          "jsx-7078ffb922cb3c38 " +
                          (joinClassNames(
                            "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                            "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                          ) || "")
                        }
                      >
                        <ExpandVerticalIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="OlAl5i" /* Expand all */ />
                      </button>
                    </MenuItem>
                    <MenuItem>
                      <button
                        data-element-id="sidebar-folders-collapse-all-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          const mapped = asArray(folderList).map(
                            (folder) => folder.id,
                          );
                          const options = {};
                          mapped.forEach((item) => {
                            options[item] = false;
                          });
                          setSavedFolderOpenState(
                            (previousSavedFolderOpenState) => ({
                              ...previousSavedFolderOpenState,
                              ...options,
                            }),
                          );
                        }}
                        className={
                          "jsx-7078ffb922cb3c38 " +
                          (joinClassNames(
                            "data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 text-slate-900 dark:text-white",
                            "group flex w-full items-center rounded-md px-2 py-2 text-sm",
                          ) || "")
                        }
                      >
                        <CollapseVerticalIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="qvWGzP" /* Collapse all */ />
                      </button>
                    </MenuItem>
                  </FolderMenuPanel>
                </PopTransition>
              </Dropdown>
            </CenteredRow>
          </div>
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
                <Trans
                  id="zOYG6Z" /* Click the button above to start a new chat */
                />
              </Paragraph>
            </div>
          )
        ) : null}
        <SetFolderOpenStateSetFolderList
          setFolderOpenState={setSavedFolderOpenState}
          setFolderList={setFolderList}
          moveChatsToFolder={moveChatsToFolder}
        >
          {folderCategoryExpanded
            ? visibleFolders
                .filter(
                  (folder) =>
                    !folder.parentID ||
                    !visibleFolders.some(
                      (visibleFolder) => visibleFolder.id === folder.parentID,
                    ),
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
        </SetFolderOpenStateSetFolderList>
      </SidebarThemeContainer>
    </div>
  );
}
