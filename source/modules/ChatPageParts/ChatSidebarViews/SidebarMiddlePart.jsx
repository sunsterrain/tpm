import { MoreVerticalIcon } from "../../icons/MoreVerticalIcon.jsx";
import { ChevronRightIcon } from "../../icons/ChevronRightIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ChevronLeftIcon } from "../../icons/ChevronLeftIcon.jsx";
import {
  SidebarThemeContainer,
  FolderPlusIcon,
  FillSecondaryfillView7,
  FillSecondaryfillView8,
  DataView,
} from "../../ChatPage.jsx";
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import { SidebarThemedIconButton } from "../../ui/SidebarIconButton.jsx";
import { joinClassNames, asArray } from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import * as React from "react";
import { SetFolderOpenStateSetFolderListView } from "../SetFolderOpenStateSetFolderListView.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
export function SidebarMiddlePart({
  chatsLoaded,
  K: K10,
  viewArchivedChats,
  setViewArchivedChats,
  eb: eb2,
  eO: eO2,
  tr: tr2,
  setFolderCategoryExpanded,
  folderCategoryExpanded,
  Q: Q10,
  eg: eg2,
  folderList4,
  setSavedFolderOpenState,
  filteredChats,
  moveChatsToFolder,
  tm: tm2,
  compactSidebarLine,
  tc: tc2,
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
        {!K10 && viewArchivedChats ? (
          <ReactJsxRuntime.Fragment>
            <button
              data-element-id="sidebar-archived-back-button"
              onClick={() => setViewArchivedChats(!viewArchivedChats)}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "rounded-lg cursor-default px-2 py-2 text-sm text-center mb-2 font-semibold w-full transition-colors flex items-center justify-center gap-1",
                  eb2 === "always-dark"
                    ? "text-white/70 hover:text-white"
                    : "text-slate-900/70 hover:text-slate-900 dark:text-white/70 dark:hover:text-white",
                ) || "")
              }
            >
              <ChevronLeftIcon className="inline-block w-3 h-3" />
              <span className="jsx-7078ffb922cb3c38">
                <Trans id="qn5Xo4" />
              </span>
            </button>
            <p
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "font-semibold px-2 py-2",
                  eb2 === "always-dark"
                    ? "text-white"
                    : "dark:text-slate-300 text-slate-900",
                ) || "")
              }
            >
              <Trans
                id="_KP5IY"
                values={{
                  0: eO2.length,
                }}
              />
            </p>
          </ReactJsxRuntime.Fragment>
        ) : null}
        {!(viewArchivedChats && tr2.length === 0) && (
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
                eb2 === "always-dark"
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
                  eb2 === "always-dark"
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
                <Trans id="HSh8u_" />
              </span>
              <span
                className={
                  "jsx-7078ffb922cb3c38 " +
                  (joinClassNames(
                    eb2 === "always-dark"
                      ? "text-white/70 bg-white/10"
                      : "text-slate-900/70 bg-slate-900/10 dark:text-white/70 dark:bg-white/10",
                    "whitespace-nowrap text-xs h-4 px-1 rounded-full flex items-center justify-center",
                  ) || "")
                }
              >
                {tr2.filter((item) => !item.parentID).length}
              </span>
            </span>
            <Stack
              className="jsx-7078ffb922cb3c38"
              layout="row"
              align="center"
              justify="center"
              px="2"
              gap="2"
            >
              <SidebarThemedIconButton
                onClick={(event) => {
                  let text;
                  event.stopPropagation();
                  setFolderCategoryExpanded(true);
                  text = "fo-" + uuidv4();
                  Q10((items) => {
                    let sorted = [...items].sort(
                      (left, right) => (left.order || 0) - (right.order || 0),
                    );
                    return [
                      {
                        id: text,
                        title: i18n._({
                          id: "-VXUp8",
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
                  eg2((items) => new Set([...items, text]));
                }}
                data-element-id="create-new-folder"
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "LVG0PJ",
                })}
                icon={FolderPlusIcon}
                size="small"
                aria-label={i18n._({
                  id: "LVG0PJ",
                })}
              />
              <Menu as="div" className="relative inline-block text-start">
                <MenuButton
                  data-element-id="sidebar-folders-menu-button"
                  aria-label={i18n._({
                    id: "oQ_KtC",
                  })}
                  className={joinClassNames(
                    eb2 === "always-dark"
                      ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                      : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                    "flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto",
                  )}
                  onClick={(event) => event.stopPropagation()}
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuButton>
                <Transition
                  as={React.Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <MenuItems
                    data-element-id="sidebar-folders-menu"
                    modal={false}
                    anchor="bottom end"
                    className="z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"
                  >
                    <MenuItem>
                      <button
                        data-element-id="sidebar-folders-expand-all-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          let mapped = asArray(folderList4).map(
                              (item) => item.id,
                            ),
                            options = {};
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
                        <FillSecondaryfillView7
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="OlAl5i" />
                      </button>
                    </MenuItem>
                    <MenuItem>
                      <button
                        data-element-id="sidebar-folders-collapse-all-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          let mapped = asArray(folderList4).map(
                              (item) => item.id,
                            ),
                            options = {};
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
                        <FillSecondaryfillView8
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="qvWGzP" />
                      </button>
                    </MenuItem>
                  </MenuItems>
                </Transition>
              </Menu>
            </Stack>
          </div>
        )}
        {filteredChats.length === 0 && asArray(folderList4).length === 0 ? (
          K10 ? (
            <Stack
              className="jsx-7078ffb922cb3c38"
              space="1"
              extraClassName="text-gray-500"
              textAlign="center"
              my="2"
            >
              <Text as="p" className="jsx-7078ffb922cb3c38" scale="sm">
                <Trans id="Ev2r9A" />
              </Text>
              <Text as="p" className="jsx-7078ffb922cb3c38" scale="xs">
                <Trans
                  id="tSEkZI"
                  values={{
                    searchKeyword: K10,
                  }}
                />
              </Text>
            </Stack>
          ) : (
            <div
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  eb2 === "always-dark"
                    ? "border-slate-900/20 text-white/70"
                    : "border-slate-900/20 text-slate-900/60 dark:border-white/20 dark:text-white/70",
                  "text-center space-y-1 flex flex-col items-center justify-center p-4 border-dashed border-2 rounded-lg mx-2 my-2",
                ) || "")
              }
            >
              <Text as="p" className="jsx-7078ffb922cb3c38" scale="sm">
                <Trans id="nfEdoc" />
              </Text>
              <Text as="p" className="jsx-7078ffb922cb3c38" scale="xs">
                <Trans id="zOYG6Z" />
              </Text>
            </div>
          )
        ) : null}
        <SetFolderOpenStateSetFolderListView
          setFolderOpenState={setSavedFolderOpenState}
          setFolderList={Q10}
          moveChatsToFolder={moveChatsToFolder}
        >
          {folderCategoryExpanded
            ? tr2
                .filter(
                  (item) =>
                    !item.parentID ||
                    !tr2.some((item2) => item2.id === item.parentID),
                )
                .map(tm2)
            : null}
          <DataView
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
            {tc2("ROOT", 0)}
          </DataView>
        </SetFolderOpenStateSetFolderListView>
      </SidebarThemeContainer>
    </div>
  );
}
