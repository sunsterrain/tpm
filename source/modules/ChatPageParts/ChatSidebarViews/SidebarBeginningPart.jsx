import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ArchiveBoxIcon } from "../../icons/ArchiveBoxIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import {
  MirrorInRtlWidthView,
  FolderMoveIcon,
  DocumentExportIcon,
} from "../../ChatPage.jsx";
import { ArchiveDownloadIcon } from "../../agents/SkillInstallationDialog.jsx";
import { CloseThinIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { SidebarThemedIconButton } from "../../ui/SidebarIconButton.jsx";
import {
  joinClassNames,
  getHueBackgroundColor,
  isChatFeatureEnabled,
  nameToHexColor,
} from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { IconIconPositionView } from "../IconIconPositionView.jsx";
import { ChatBubbleIcon } from "../ChatBubbleIcon.jsx";
import { UserProfileImageView } from "../UserProfileImageView.jsx";
import { ChatFilterSort } from "../ChatFilterSort.jsx";
import * as React from "react";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
export function SidebarBeginningPart({
  eb: eb2,
  eJ: eJ2,
  ev: ev2,
  hostConfig,
  onProfileClick,
  th: th2,
  setSidebarOpen,
  K: K10,
  V: V10,
  eF: eF2,
  e1: callback,
  eB: eB2,
  tags,
  setTags,
  eU: eU2,
  selectedModelIDs,
  setSelectedModelIDs,
  selectedChatSortOption,
  setSelectedChatSortOption,
  eq: eq2,
  filteredChats,
  eW: eW2,
  ew: ew2,
  moveChatsToFolder,
  viewArchivedChats,
  onUnarchiveMultipleChats,
  onArchiveMultipleChats,
  onExportChats,
  e$: e$2,
  onDeleteChats,
  eY: eY2,
}) {
  return (
    <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
      <div
        data-element-id="sidebar-beginning-part"
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            eb2 === "always-dark"
              ? "bg-[--workspace-color]"
              : "bg-slate-100 dark:bg-[--workspace-color]",
            "p-2 space-y-3",
          ) || "")
        }
      >
        <ContainerBox
          className="jsx-7078ffb922cb3c38"
          layout="row"
          align="center"
          justify="center"
          gapX="2"
        >
          <IconIconPositionView
            onClick={eJ2}
            data-element-id="new-chat-button-in-side-bar"
            text={i18n._({
              id: "hIQkLb",
            })}
            icon={ChatBubbleIcon}
            iconPosition="first"
            size="medium"
            className="w-full !px-2 @[250px]:!ps-3 @[250px]:!pe-4"
            textClassName="hidden @[250px]:inline"
            style={{
              backgroundColor: getHueBackgroundColor({
                hue: ev2,
              }),
            }}
          />
          {isChatFeatureEnabled("yourProfile", hostConfig.chatFeatures) ? (
            <button
              data-element-id="sidebar-chat-profiles-button"
              onClick={onProfileClick}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  eb2 === "always-dark"
                    ? "hover:bg-white/20 focus:bg-white/20"
                    : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
                  "p-1 -m-1 cursor-default group flex items-center justify-center font-medium flex-col focus:outline-none focus:ring-0 rounded-[15px] flex-shrink-0 focus:outline-0 transition-colors",
                ) || "")
              }
            >
              <UserProfileImageView className="w-11 h-11 rounded-xl" />
              <ScreenReaderText className="jsx-7078ffb922cb3c38">
                <Trans id="lO1Uso" />
              </ScreenReaderText>
            </button>
          ) : null}
          {th2 ? null : (
            <SidebarThemedIconButton
              data-element-id="sidebar-close-button"
              onClick={() => setSidebarOpen(false)}
              aria-label={i18n._({
                id: "62Ciis",
              })}
              icon={MirrorInRtlWidthView}
              size="extra-medium"
            />
          )}
        </ContainerBox>
        <Stack
          className="jsx-7078ffb922cb3c38 h-11"
          justify="start"
          align="center"
          gap="2"
          layout="inline"
          fullWidth
        >
          <div
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames(
                "w-[calc(100%-80px)]",
                "flex h-full items-center relative transition-[width] ease-in-out",
              ) || "")
            }
          >
            <input
              data-element-id="search-chats-bar"
              type="text"
              placeholder={i18n._({
                id: "a4xYoA",
              })}
              value={K10}
              onChange={(event) => V10(event.target.value)}
              onKeyDown={(event) => {
                event.keyCode === 27 && V10("");
              }}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "w-full grow h-full ps-8 pe-6 text-base leading-normal rounded-xl col-start-1 row-start-1 border-0 focus:ring-2 focus:ring-blue-600 focus:ring-inset",
                  eb2 === "always-dark"
                    ? "placeholder:text-white/70 text-white bg-[color:--sidebar-color] "
                    : "dark:placeholder:text-white/70 placeholder:text-slate-500 text-slate-900 bg-slate-900/10 dark:text-white dark:bg-[color:--sidebar-color] ",
                ) || "")
              }
            />
            <span
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "pointer-events-none absolute inset-x-0 ps-2 self-center justify-self-start",
                  eb2 === "always-dark"
                    ? "text-white/70"
                    : "dark:text-white/70 text-slate-500",
                ) || "")
              }
            >
              <SearchIcon className="h-5 w-5" />
            </span>
            <button
              data-element-id="sidebar-search-clear-button"
              aria-label={i18n._({
                id: "V8yTm6",
              })}
              onClick={() => V10("")}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  eb2 === "always-dark"
                    ? "text-white"
                    : "dark:text-white text-slate-500",
                  K10 ? "block" : "hidden",
                  "ms-auto transition-all me-2 w-4 h-4 absolute inset-x-0 self-center justify-self-end focus-visible:outline-blue-600",
                ) || "")
              }
            >
              <CloseIcon className="w-4 h-4" />
            </button>
          </div>
          <div
            className={
              "jsx-7078ffb922cb3c38 " +
              (joinClassNames(
                "opacity-100 w-auto",
                "flex items-center shrink-0 transition-all",
              ) || "")
            }
          >
            {eF2 ? (
              <SidebarThemedIconButton
                onClick={callback}
                data-element-id="select-chats-symbol"
                icon={CloseIcon}
                size="medium"
                aria-label={i18n._({
                  id: "dEgA5A",
                })}
              />
            ) : (
              <SidebarThemedIconButton
                onClick={() => {
                  trackVercelEvent("sidebar-buttons", {
                    type: "select-multiple",
                  });
                  eB2(true);
                }}
                data-element-id="select-chats-symbol"
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "hJGyn0",
                })}
                icon={ListLayoutIcon}
                size="medium"
                aria-label={i18n._({
                  id: "hJGyn0",
                })}
              />
            )}
            <ChatFilterSort
              tags={tags}
              setTags={setTags}
              models={eU2}
              selectedModelIDs={selectedModelIDs}
              setSelectedModelIDs={setSelectedModelIDs}
              selectedOption={selectedChatSortOption}
              setSelectedOption={setSelectedChatSortOption}
            />
          </div>
        </Stack>
        {tags.length > 0 || selectedModelIDs.length > 0 ? (
          <WrappingRow className="jsx-7078ffb922cb3c38" gap="2" align="center">
            {tags.map((tag, index) => (
              <Button
                data-element-id="sidebar-tag-filter-button"
                data-element-key={tag.id}
                onClick={(event) => {
                  setTags((previousTags) =>
                    previousTags.filter(
                      (previousTag) => previousTag.name !== tag.name,
                    ),
                  );
                }}
                style={{
                  backgroundColor: nameToHexColor(tag.name),
                }}
                layout="row"
                gap="space1"
                scale="xs"
                cursor="default"
                wrap="nowrap"
                className="jsx-7078ffb922cb3c38 text-white px-1 py-[2px] rounded-sm hover:opacity-70"
                key={tag.id}
              >
                <span className="jsx-7078ffb922cb3c38">{tag.name}</span>
                <CloseThinIcon />
              </Button>
            ))}
            {selectedModelIDs.map((selectedModelID) => {
              let found = eU2.find((item) => item.id === selectedModelID);
              return (
                <button
                  data-element-id="sidebar-model-filter-button"
                  data-element-key={selectedModelID}
                  onClick={() => {
                    setSelectedModelIDs((previousSelectedModelIDs) =>
                      previousSelectedModelIDs.filter(
                        (previousSelectedModelID) =>
                          previousSelectedModelID !== selectedModelID,
                      ),
                    );
                  }}
                  className="jsx-7078ffb922cb3c38 cursor-default bg-slate-500 text-white text-xs space-x-1 flex items-center px-1 py-[2px] rounded-sm whitespace-nowrap max-w-full hover:opacity-70"
                  key={selectedModelID}
                >
                  <Text className="jsx-7078ffb922cb3c38" truncate>
                    {found?.title || selectedModelID}
                  </Text>
                  <CloseIcon className="w-3 h-3 shrink-0" />
                </button>
              );
            })}
          </WrappingRow>
        ) : null}
        {eF2 && (
          <Row className="jsx-7078ffb922cb3c38" fullWidth gapX="2">
            <Field
              data-element-id="sidebar-select-all-checkbox"
              type="checkbox"
              checked={eq2.length > 0 && eq2.length === filteredChats.length}
              onChange={() => {
                eq2.length !== filteredChats.length
                  ? eW2(filteredChats.map((filteredChat) => filteredChat.id))
                  : eW2([]);
              }}
              variant="soft"
              scale="box"
              rounded="lg"
              layout="none"
              className="jsx-7078ffb922cb3c38 appearance-none focus:ring-0 focus:ring-offset-0 focus-visible:outline-none focus-visible:ring-0"
            />
            <Menu as="div" className="relative w-full grow">
              <MenuButton
                data-element-id="sidebar-bulk-action-menu-button"
                disabled={!eq2.length}
                className={joinClassNames(
                  "w-full rounded-lg border ps-3.5 pe-2.5 group flex items-center justify-center h-9 text-center text-sm font-semibold leading-tight gap-x-1.5 transition-all cursor-default disabled:bg-transparent",
                  eb2 === "always-dark"
                    ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25"
                    : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25",
                )}
              >
                <InlineRow className="jsx-7078ffb922cb3c38" gap="0.5">
                  <Trans id="s68EDj" />
                  <span
                    className={
                      "jsx-7078ffb922cb3c38 " +
                      (joinClassNames(
                        "text-sm font-medium leading-tight",
                        eb2 === "always-dark"
                          ? "group-disabled:text-neutral-500 text-slate-400 "
                          : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 ",
                      ) || "")
                    }
                  >
                    ({eq2.length})
                  </span>
                </InlineRow>
                <ChevronDownIcon
                  className="w-[18px] h-[18px] flex-shrink-0"
                  aria-hidden="true"
                />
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
                  data-element-id="sidebar-bulk-action-menu"
                  modal={false}
                  className="absolute z-40 end-0 start-0 top-full mt-2 origin-top-right divide-y divide-gray-100 rounded-md bg-white shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
                >
                  <Stack className="jsx-7078ffb922cb3c38" px="1" py="1">
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-move-menu-item"
                        onClick={() => {
                          ew2({
                            onFolderSelected: async (value) => {
                              await moveChatsToFolder(
                                eq2,
                                value === "ROOT" ? null : value,
                              );
                              callback();
                            },
                          });
                        }}
                        className={
                          "jsx-7078ffb922cb3c38 " +
                          (joinClassNames(
                            "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                            "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                          ) || "")
                        }
                      >
                        <FolderMoveIcon
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                        <span className="jsx-7078ffb922cb3c38">
                          <Trans id="_DMBqC" />
                        </span>
                      </button>
                    </MenuItem>
                    {viewArchivedChats ? (
                      <MenuItem>
                        <button
                          data-element-id="sidebar-bulk-unarchive-menu-item"
                          onClick={() => {
                            onUnarchiveMultipleChats(eq2);
                            callback();
                          }}
                          className={
                            "jsx-7078ffb922cb3c38 " +
                            (joinClassNames(
                              "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                              "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                            ) || "")
                          }
                        >
                          <ArchiveBoxIcon
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                          <span className="jsx-7078ffb922cb3c38">
                            <Trans id="5JOLV9" />
                          </span>
                        </button>
                      </MenuItem>
                    ) : (
                      <MenuItem>
                        <button
                          data-element-id="sidebar-bulk-archive-menu-item"
                          onClick={() => {
                            onArchiveMultipleChats(eq2);
                            callback();
                          }}
                          className={
                            "jsx-7078ffb922cb3c38 " +
                            (joinClassNames(
                              "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                              "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                            ) || "")
                          }
                        >
                          <ArchiveDownloadIcon
                            className="w-4 h-4"
                            aria-hidden="true"
                          />
                          <span className="jsx-7078ffb922cb3c38">
                            <Trans id="B495Gs" />
                          </span>
                        </button>
                      </MenuItem>
                    )}
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-export-menu-item"
                        onClick={() => {
                          onExportChats(eq2);
                        }}
                        className={
                          "jsx-7078ffb922cb3c38 " +
                          (joinClassNames(
                            "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                            "data-[focus]:bg-blue-600 data-[focus]:text-white text-gray-900",
                          ) || "")
                        }
                      >
                        <DocumentExportIcon
                          className="w-4 h-4"
                          aria-hidden="true"
                        />
                        <span className="jsx-7078ffb922cb3c38">
                          <Trans id="GS-Mus" />
                        </span>
                      </button>
                    </MenuItem>
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-delete-menu-item"
                        onClickCapture={(event) => {
                          if (e$2) {
                            onDeleteChats(eq2);
                            callback();
                          } else {
                            event.stopPropagation();
                            eY2(true);
                          }
                        }}
                        className={
                          "jsx-7078ffb922cb3c38 " +
                          (joinClassNames(
                            "cursor-default group flex shrink-0 whitespace-nowrap space-x-2 w-full items-center rounded-md px-2 py-2 text-sm",
                            "data-[focus]:bg-red-600 data-[focus]:text-white text-red-500",
                            e$2 && "!bg-red-500 text-white",
                          ) || "")
                        }
                      >
                        <TrashIcon className="w-4 h-4" aria-hidden="true" />
                        <span className="jsx-7078ffb922cb3c38">
                          {e$2 ? <Trans id="Aqw8Kb" /> : <Trans id="cnGeoo" />}
                        </span>
                      </button>
                    </MenuItem>
                  </Stack>
                </MenuItems>
              </Transition>
            </Menu>
          </Row>
        )}
      </div>
    </div>
  );
}
