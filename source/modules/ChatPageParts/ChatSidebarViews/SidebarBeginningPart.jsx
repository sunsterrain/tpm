import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ArchiveBoxIcon } from "../../icons/ArchiveBoxIcon.jsx";
import { ChevronDownIcon } from "../../icons/ChevronDownIcon.jsx";
import { ListLayoutIcon } from "../../icons/ListLayoutIcon.jsx";
import { CloseIcon } from "../../icons/CloseIcon.jsx";
import {
  IndentListIcon,
  FolderMoveIcon,
  DocumentExportIcon,
} from "../../ChatPage.jsx";
import { ArchiveDownloadIcon } from "../../agents/SkillInstallationDialog.jsx";
import { CloseThinIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { trackVercelEvent } from "../../Account.jsx";
import { SearchIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { SidebarThemedIconButton } from "../../ui/SidebarIconButton.jsx";
import {
  getHueBackgroundColor,
  isChatFeatureEnabled,
  nameToHexColor,
} from "../../ChatUtilities.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { MenuItem } from "@headlessui/react";
import { IconTextButton } from "../IconTextButton.jsx";
import { ChatBubbleIcon } from "../ChatBubbleIcon.jsx";
import { UserProfileImage } from "../UserProfileImage.jsx";
import { ChatFilterSort } from "../ChatFilterSort.jsx";
import { ContainerBox } from "../../components/ui/ContainerBox.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { ScreenReaderText } from "../../components/ui/ScreenReaderText.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { WrappingRow } from "../../components/ui/WrappingRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Field } from "../../components/ui/Field.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import { Dropdown } from "../../components/ui/Dropdown.jsx";
import { MenuPanel } from "../../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../../components/ui/PopTransition.jsx";
export function SidebarBeginningPart({
  resolvedSidebarTheme,
  handleIconTextButtonClick,
  sidebarColorHue: hue,
  hostConfig,
  onProfileClick,
  isMissing,
  setSidebarOpen,
  searchText,
  setText,
  isSelecting,
  stopSelecting,
  setIsSelecting,
  tags,
  setTags,
  models,
  selectedModelIDs,
  setSelectedModelIDs,
  selectedChatSortOption,
  setSelectedChatSortOption,
  selectedChatIDs,
  filteredChats,
  setItems,
  moveToFolder,
  moveChatsToFolder,
  viewArchivedChats,
  onUnarchiveMultipleChats,
  onArchiveMultipleChats,
  onExportChats,
  e$2,
  onDeleteChats,
  setFlag,
}) {
  return (
    <div className="jsx-7078ffb922cb3c38 flex-shrink-0">
      <div
        data-element-id="sidebar-beginning-part"
        className={
          "jsx-7078ffb922cb3c38 " +
          (joinClassNames(
            resolvedSidebarTheme === "always-dark"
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
          <IconTextButton
            onClick={handleIconTextButtonClick}
            data-element-id="new-chat-button-in-side-bar"
            text={i18n._({
              id: "hIQkLb" /* New chat */,
            })}
            icon={ChatBubbleIcon}
            iconPosition="first"
            size="medium"
            className="w-full !px-2 @[250px]:!ps-3 @[250px]:!pe-4"
            textClassName="hidden @[250px]:inline"
            style={{
              backgroundColor: getHueBackgroundColor({
                hue,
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
                  resolvedSidebarTheme === "always-dark"
                    ? "hover:bg-white/20 focus:bg-white/20"
                    : "hover:bg-slate-900/15 focus:bg-slate-900/15 dark:hover:bg-white/20 dark:focus:bg-white/20",
                  "p-1 -m-1 cursor-default group flex items-center justify-center font-medium flex-col focus:outline-none focus:ring-0 rounded-[15px] flex-shrink-0 focus:outline-0 transition-colors",
                ) || "")
              }
            >
              <UserProfileImage className="w-11 h-11 rounded-xl" />
              <ScreenReaderText className="jsx-7078ffb922cb3c38">
                <Trans id="lO1Uso" /* Chat Profiles */ />
              </ScreenReaderText>
            </button>
          ) : null}
          {isMissing ? null : (
            <SidebarThemedIconButton
              data-element-id="sidebar-close-button"
              onClick={() => setSidebarOpen(false)}
              aria-label={i18n._({
                id: "62Ciis" /* Close sidebar */,
              })}
              icon={IndentListIcon}
              size="extra-medium"
            />
          )}
        </ContainerBox>
        <Stack
          h="11"
          className="jsx-7078ffb922cb3c38"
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
                id: "a4xYoA" /* Search chats */,
              })}
              value={searchText}
              onChange={(event) => setText(event.target.value)}
              onKeyDown={(event) => {
                if (event.keyCode === 27) {
                  setText("");
                }
              }}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  "w-full grow h-full ps-8 pe-6 text-base leading-normal rounded-xl col-start-1 row-start-1 border-0 focus:ring-2 focus:ring-blue-600 focus:ring-inset",
                  resolvedSidebarTheme === "always-dark"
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
                  resolvedSidebarTheme === "always-dark"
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
                id: "V8yTm6" /* Clear search */,
              })}
              onClick={() => setText("")}
              className={
                "jsx-7078ffb922cb3c38 " +
                (joinClassNames(
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white"
                    : "dark:text-white text-slate-500",
                  searchText ? "block" : "hidden",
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
            {isSelecting ? (
              <SidebarThemedIconButton
                onClick={stopSelecting}
                data-element-id="select-chats-symbol"
                icon={CloseIcon}
                size="medium"
                aria-label={i18n._({
                  id: "dEgA5A" /* Cancel */,
                })}
              />
            ) : (
              <SidebarThemedIconButton
                onClick={() => {
                  trackVercelEvent("sidebar-buttons", {
                    type: "select-multiple",
                  });
                  setIsSelecting(true);
                }}
                data-element-id="select-chats-symbol"
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "hJGyn0" /* Select multiple chats */,
                })}
                icon={ListLayoutIcon}
                size="medium"
                aria-label={i18n._({
                  id: "hJGyn0" /* Select multiple chats */,
                })}
              />
            )}
            <ChatFilterSort
              tags={tags}
              setTags={setTags}
              models={models}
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
                tone="white"
                px="1"
                className="jsx-7078ffb922cb3c38 py-[2px] rounded-sm hover:opacity-70"
                key={tag.id}
              >
                <span className="jsx-7078ffb922cb3c38">{tag.name}</span>
                <CloseThinIcon />
              </Button>
            ))}
            {selectedModelIDs.map((selectedModelID) => {
              const found = models.find(
                (model) => model.id === selectedModelID,
              );
              return (
                <Button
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
                  layout="row"
                  gap="space1"
                  scale="xs"
                  cursor="default"
                  wrap="nowrap"
                  tone="white"
                  maxWidth="full"
                  px="1"
                  className="jsx-7078ffb922cb3c38 bg-slate-500 py-[2px] rounded-sm hover:opacity-70"
                  key={selectedModelID}
                >
                  <Text className="jsx-7078ffb922cb3c38" truncate>
                    {found?.title || selectedModelID}
                  </Text>
                  <CloseIcon className="w-3 h-3 shrink-0" />
                </Button>
              );
            })}
          </WrappingRow>
        ) : null}
        {isSelecting && (
          <Row className="jsx-7078ffb922cb3c38" fullWidth gapX="2">
            <Field
              data-element-id="sidebar-select-all-checkbox"
              type="checkbox"
              checked={
                selectedChatIDs.length > 0 &&
                selectedChatIDs.length === filteredChats.length
              }
              onChange={() => {
                if (selectedChatIDs.length !== filteredChats.length) {
                  setItems(
                    filteredChats.map((filteredChat) => filteredChat.id),
                  );
                } else {
                  setItems([]);
                }
              }}
              variant="soft"
              scale="box"
              rounded="lg"
              layout="none"
              focusLine="none"
              plainLook
              className="jsx-7078ffb922cb3c38"
            />
            <Dropdown position="relative" grow="fill" fullWidth>
              <MenuTrigger
                data-element-id="sidebar-bulk-action-menu-button"
                disabled={!selectedChatIDs.length}
                layout="rowCenter"
                rounded="lg"
                weight="semibold"
                fullWidth
                transition="all"
                scale="sm"
                align="center"
                cursor="default"
                border
                gapX="1.5"
                group
                pe="2.5"
                h="9"
                disabledFill="clear"
                className={joinClassNames(
                  "ps-3.5 leading-tight",
                  resolvedSidebarTheme === "always-dark"
                    ? "hover:bg-gray-500 disabled:border-neutral-600 disabled:text-neutral-500 border-slate-600 text-white hover:bg-white/20 active:bg-white/25"
                    : "text-slate-900 border-slate-400 hover:bg-slate-900/10 active:bg-slate-900/15 disabled:text-neutral-400 disabled:border-neutral-300 dark:disabled:border-neutral-600 dark:disabled:text-neutral-500 dark:border-slate-600 dark:text-white dark:hover:bg-white/20 dark:active:bg-white/25",
                )}
              >
                <InlineRow className="jsx-7078ffb922cb3c38" gap="0.5">
                  <Trans id="s68EDj" /* Bulk Action */ />
                  <span
                    className={
                      "jsx-7078ffb922cb3c38 " +
                      (joinClassNames(
                        "text-sm font-medium leading-tight",
                        resolvedSidebarTheme === "always-dark"
                          ? "group-disabled:text-neutral-500 text-slate-400 "
                          : "text-slate-400 group-disabled:text-neutral-300 dark:group-disabled:text-neutral-500 dark:text-slate-400 ",
                      ) || "")
                    }
                  >
                    ({selectedChatIDs.length})
                  </span>
                </InlineRow>
                <ChevronDownIcon
                  className="w-[18px] h-[18px] flex-shrink-0"
                  aria-hidden="true"
                />
              </MenuTrigger>
              <PopTransition>
                <MenuPanel
                  data-element-id="sidebar-bulk-action-menu"
                  modal={false}
                  surface="light"
                  placement="belowStart"
                  rowLines
                  rounded="md"
                  offset="2"
                  layer="40"
                  grow="topEnd"
                  className="end-0"
                >
                  <Stack className="jsx-7078ffb922cb3c38" px="1" py="1">
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-move-menu-item"
                        onClick={() => {
                          moveToFolder({
                            onFolderSelected: async (targetFolderID) => {
                              await moveChatsToFolder(
                                selectedChatIDs,
                                targetFolderID === "ROOT"
                                  ? null
                                  : targetFolderID,
                              );
                              stopSelecting();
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
                          <Trans id="_DMBqC" /* Move To Folder */ />
                        </span>
                      </button>
                    </MenuItem>
                    {viewArchivedChats ? (
                      <MenuItem>
                        <button
                          data-element-id="sidebar-bulk-unarchive-menu-item"
                          onClick={() => {
                            onUnarchiveMultipleChats(selectedChatIDs);
                            stopSelecting();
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
                            <Trans id="5JOLV9" /* Unarchive */ />
                          </span>
                        </button>
                      </MenuItem>
                    ) : (
                      <MenuItem>
                        <button
                          data-element-id="sidebar-bulk-archive-menu-item"
                          onClick={() => {
                            onArchiveMultipleChats(selectedChatIDs);
                            stopSelecting();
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
                            <Trans id="B495Gs" /* Archive */ />
                          </span>
                        </button>
                      </MenuItem>
                    )}
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-export-menu-item"
                        onClick={() => {
                          onExportChats(selectedChatIDs);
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
                          <Trans id="GS-Mus" /* Export */ />
                        </span>
                      </button>
                    </MenuItem>
                    <MenuItem>
                      <button
                        data-element-id="sidebar-bulk-delete-menu-item"
                        onClickCapture={(event) => {
                          if (e$2) {
                            onDeleteChats(selectedChatIDs);
                            stopSelecting();
                          } else {
                            event.stopPropagation();
                            setFlag(true);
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
                          {e$2 ? (
                            <Trans id="Aqw8Kb" /* Sure? */ />
                          ) : (
                            <Trans id="cnGeoo" /* Delete */ />
                          )}
                        </span>
                      </button>
                    </MenuItem>
                  </Stack>
                </MenuPanel>
              </PopTransition>
            </Dropdown>
          </Row>
        )}
      </div>
    </div>
  );
}
