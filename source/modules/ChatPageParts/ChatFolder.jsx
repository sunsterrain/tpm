import { TrashIcon } from "../icons/TrashIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import {
  FolderDepthLines,
  FolderOpenIcon,
  FolderPlusIcon,
  FolderMoveIcon,
} from "../ChatPage.jsx";
import { PlusIcon, PaperclipIcon } from "../ChatStorage.jsx";
import { SidebarThemedIconButton } from "../ui/SidebarIconButton.jsx";
import { ModelAndProviderIcons } from "../providers/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { FolderFilledIcon } from "../agents/MemoryDetailDialog.jsx";
import { localizeExamplesFolderTitle } from "../chat/ExamplesFolderLocalization.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { isChatFeatureEnabled } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { i18n } from "@lingui/core";
import TextareaAutosize from "react-textarea-autosize";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export const ChatFolder = ({
  onEdit,
  onDeleteFolder,
  onProjectSettingsClick,
  onMoveToFolder,
  folder,
  dragHandle,
  onAddNewChat,
  onAddNewFolder,
  getAgentByID,
  depth = 0,
  isNewlyCreated = false,
  onEditStarted,
  open,
  setOpen,
  compactStyle,
}) => {
  const [showCenteredRow, setShowCenteredRow] = useState(false);
  const [state, setState] = useState(
    folder?.title ||
      i18n._({
        id: "-VXUp8" /* New Project */,
      }),
  );
  const ref = useRef(null);
  const spanRef = useRef(null);
  const hasAutoStartedEditRef = useRef(false);
  const [isTitleTruncated, setIsTitleTruncated] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const model = isChatFeatureEnabled(
    "modelSettings",
    chatRuntimeContext.serverHostConfig?.chatFeatures,
  )
    ? folder.settings?.model
    : null;
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const handleClick = () => {
    onEdit({
      ...folder,
      title: state,
      updatedAt: new Date(),
      syncedAt: null,
    });
    setState(undefined);
    setShowCenteredRow(false);
  };
  const handleClick2 = () => {
    setState(undefined);
    setShowCenteredRow(false);
  };
  const startEditing = useCallback(() => {
    setShowCenteredRow(true);
    setState(folder.title);
    setTimeout(() => {
      ref.current.focus();
      ref.current.setSelectionRange(0, folder.title?.length || 0);
    }, 100);
  }, [folder.title]);
  useEffect(() => {
    if (
      !(!isNewlyCreated || hasAutoStartedEditRef.current || showCenteredRow)
    ) {
      hasAutoStartedEditRef.current = true;
      startEditing();
      onEditStarted?.();
    }
  }, [isNewlyCreated, showCenteredRow, onEditStarted, startEditing]);
  const localizeExamplesFolderTitleResult = localizeExamplesFolderTitle(folder);
  useEffect(() => {
    if (spanRef.current) {
      const current = spanRef.current;
      setIsTitleTruncated(current.scrollWidth > current.clientWidth);
    }
  }, [localizeExamplesFolderTitleResult]);
  return (
    <Stack
      data-element-id="chat-folder-item"
      data-element-key={folder.id}
      position="relative"
      className={joinClassNames()}
      style={{
        paddingInlineStart: `${16 * depth}px`,
      }}
    >
      <FolderDepthLines depth={depth} />
      <div
        data-element-id="chat-folder"
        className={joinClassNames(
          resolvedSidebarTheme === "always-dark"
            ? "text-white sm:hover:bg-white/10"
            : "text-slate-900 sm:hover:bg-slate-900/10 dark:text-white sm:dark:hover:bg-white/10",
          showCenteredRow
            ? null
            : "select-none touch-manipulation [-webkit-touch-callout:none]",
          "w-full flex items-center gap-x-1 justify-between h-fit sm:hover:rounded-lg group",
        )}
        {...(showCenteredRow
          ? undefined
          : {
              ...dragHandle?.attributes,
              ...dragHandle?.listeners,
            })}
      >
        <Button
          data-element-id="chat-folder-toggle-button"
          onClick={() => {
            if (!showCenteredRow) {
              setOpen(!open);
            }
          }}
          className="ps-2 py-2"
          cursor="default"
          layout="rowStart"
          extraClassName="space-x-2 min-w-0"
          fullWidth
          scale="sm"
        >
          {open ? (
            <FolderOpenIcon className="text-slate-400 h-6 w-6 flex-shrink-0" />
          ) : (
            <FolderFilledIcon className="text-slate-400 h-6 w-6 flex-shrink-0" />
          )}
          <InlineRow
            className="space-y-1 text-start"
            fullWidth
            minZero
            extraClassName="justify-center"
          >
            {showCenteredRow ? (
              <TextareaAutosize
                data-element-id="chat-folder-title-textarea"
                dir="auto"
                type="text"
                ref={ref}
                value={state === undefined ? folder.title : state}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                    handleClick();
                  }
                  if (event.key === "Escape") {
                    event.preventDefault();
                    handleClick2();
                  }
                }}
                onChange={(event) => setState(event.target.value)}
                className={joinClassNames(
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white bg-gray-900"
                    : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
                  "text-base sm:text-sm font-medium rounded px-0.5 py-px border-0 ring-2 ring-blue-600 focus:ring-2 w-full",
                )}
              />
            ) : (
              <InlineRow scale="sm" weight="medium" fullWidth>
                <span
                  ref={spanRef}
                  className="truncate min-w-0 [unicode-bidi:plaintext]"
                  {...(isTitleTruncated
                    ? {
                        "data-tooltip-id": "global",
                        "data-tooltip-content":
                          localizeExamplesFolderTitleResult ||
                          i18n._({
                            id: "e43Ana" /* (Untitled) */,
                          }),
                      }
                    : {})}
                >
                  {localizeExamplesFolderTitleResult ||
                    i18n._({
                      id: "e43Ana" /* (Untitled) */,
                    })}
                </span>
                <InlineRow
                  scale="xs"
                  nowrap
                  rounded="full"
                  px="1"
                  className={joinClassNames(
                    "ms-1 justify-center",
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70 bg-white/10"
                      : "text-slate-900/70 bg-slate-900/10 dark:bg-white/10 dark:text-white/70",
                  )}
                >
                  {folder.childrenCount ?? 0}
                </InlineRow>
                {folder.settings?.assignedAgentID ||
                model ||
                folder.settings?.systemMessage?.length ||
                folder.settings?.files?.length ? (
                  <Row gap="0.5" className="ms-2 opacity-70">
                    {folder.settings?.assignedAgentID ? (
                      <ResolvedImageAndCharacterAvatar
                        character={getAgentByID(
                          folder.settings?.assignedAgentID,
                        )}
                        size="size4"
                      />
                    ) : null}
                    {model ? (
                      <ModelAndProviderIcons model={model} size="extra-small" />
                    ) : null}
                    {folder.settings?.systemMessage?.length ? (
                      <DocumentIcon
                        className="w-4 h-4"
                        aria-label={i18n._({
                          id: "nH6IjX" /* Defined system messages */,
                        })}
                      />
                    ) : null}
                    {folder.settings?.files?.length ? (
                      <PaperclipIcon
                        className="w-4 h-4"
                        aria-label={i18n._({
                          id: "2_fy8w" /* Attached files */,
                        })}
                      />
                    ) : null}
                  </Row>
                ) : null}
              </InlineRow>
            )}
          </InlineRow>
        </Button>
        <div>
          {showCenteredRow ? (
            <CenteredRow gapX="0" gapXSm="0.5" className="pe-2">
              <SidebarThemedIconButton
                data-element-id="chat-folder-title-confirm-button"
                onClick={handleClick}
                icon={CheckIcon}
                aria-label={i18n._({
                  id: "WADQsp" /* Confirm changes */,
                })}
                size="small"
              />
              <SidebarThemedIconButton
                data-element-id="chat-folder-title-cancel-button"
                onClick={handleClick2}
                icon={CloseIcon}
                aria-label={i18n._({
                  id: "ifkrYE" /* Cancel changes */,
                })}
                size="small"
              />
            </CenteredRow>
          ) : (
            <div className="flex items-center justify-center gap-x-0.5 pe-2 sm:opacity-0 group-hover:opacity-100 transition">
              <SidebarThemedIconButton
                data-element-id="chat-folder-new-chat-button"
                onClick={() => {
                  onAddNewChat();
                  setOpen(true);
                }}
                icon={PlusIcon}
                data-tooltip-id="global"
                data-tooltip-content={i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
                aria-label={i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
                size="small"
              />
              <Menu as="div" className="relative inline-block text-start">
                <MenuButton
                  data-element-id="chat-folder-menu-button"
                  className={joinClassNames(
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white sm:hover:bg-white/20 active:bg-white/25 active:text-white disabled:text-neutral-400"
                      : "dark:text-white sm:dark:hover:bg-white/20 dark:active:bg-white/25 text-slate-900 sm:hover:bg-slate-900/15 active:bg-slate-900/25 dark:disabled:text-neutral-400 disabled:text-neutral-50",
                    "flex items-center justify-center aspect-square p-1 rounded-md cursor-default transition-all",
                  )}
                  onClick={(event) => event.stopPropagation()}
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuButton>
                <Transition
                  as={Fragment}
                  enter="transition ease-out duration-100"
                  enterFrom="transform opacity-0 scale-95"
                  enterTo="transform opacity-100 scale-100"
                  leave="transition ease-in duration-75"
                  leaveFrom="transform opacity-100 scale-100"
                  leaveTo="transform opacity-0 scale-95"
                >
                  <MenuItems
                    data-element-id="chat-folder-menu"
                    modal={false}
                    anchor="bottom end"
                    className="z-[70] rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-opacity-5 focus:outline-none  ring-1 ring-slate-200 dark:ring-white/[15%] p-2"
                  >
                    <MenuItem>
                      <Button
                        data-element-id="chat-folder-new-subfolder-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          onAddNewFolder();
                        }}
                        menuFocus
                        rounded="md"
                        layout="row"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "text-slate-900 dark:text-white group",
                        )}
                      >
                        <FolderPlusIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="cD8LMQ" /* New Subfolder */ />
                      </Button>
                    </MenuItem>
                    {isChatFeatureEnabled(
                      "useProjectSettings",
                      chatRuntimeContext.serverHostConfig?.chatFeatures,
                    ) ? (
                      <MenuItem>
                        <Button
                          data-element-id="chat-folder-project-settings-menu-item"
                          onClick={(event) => {
                            event.stopPropagation();
                            onProjectSettingsClick(folder.id);
                          }}
                          menuFocus
                          rounded="md"
                          layout="row"
                          fullWidth
                          scale="sm"
                          padding="slim"
                          className={joinClassNames(
                            "text-slate-900 dark:text-white group",
                          )}
                        >
                          <SettingsGearIcon
                            className="me-2 h-4 w-4"
                            aria-hidden="true"
                          />
                          <Trans id="Wsk5pi" /* Project Settings */ />
                        </Button>
                      </MenuItem>
                    ) : null}
                    <MenuItem>
                      <Button
                        data-element-id="chat-folder-rename-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          startEditing();
                        }}
                        menuFocus
                        rounded="md"
                        layout="row"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "text-slate-900 dark:text-white group",
                        )}
                      >
                        <EditPencilIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="2wxgft" /* Rename */ />
                      </Button>
                    </MenuItem>
                    {onMoveToFolder ? (
                      <MenuItem>
                        <Button
                          data-element-id="chat-folder-move-menu-item"
                          onClick={(event) => {
                            event.stopPropagation();
                            onMoveToFolder(folder);
                          }}
                          menuFocus
                          rounded="md"
                          layout="row"
                          fullWidth
                          scale="sm"
                          padding="slim"
                          className={joinClassNames(
                            "text-slate-900 dark:text-white group",
                          )}
                        >
                          <FolderMoveIcon
                            className="me-2 h-4 w-4"
                            aria-hidden="true"
                          />
                          <Trans id="_DMBqC" /* Move To Folder */ />
                        </Button>
                      </MenuItem>
                    ) : null}
                    <MenuItem>
                      <Button
                        data-element-id="chat-folder-delete-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          onDeleteFolder?.(folder);
                        }}
                        rounded="md"
                        layout="row"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "data-[focus]:bg-red-600 data-[focus]:text-white text-red-600 group",
                        )}
                      >
                        <TrashIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="cnGeoo" /* Delete */ />
                      </Button>
                    </MenuItem>
                  </MenuItems>
                </Transition>
              </Menu>
            </div>
          )}
        </div>
      </div>
      {open && folder.childrenCount === 0 ? (
        <Column
          data-element-id="chat-folder-empty-panel"
          position="relative"
          mt="1"
          className={joinClassNames("ps-6", compactStyle ? "" : "gap-y-2")}
        >
          <FolderDepthLines depth={1} />
          <CenteredActions
            padding="2"
            rounded="md"
            textSize="sm"
            weight="normal"
            mb="2"
            mt="2"
            bordered
            className={joinClassNames(
              "h-10 border-dashed leading-normal",
              resolvedSidebarTheme === "always-dark"
                ? "text-slate-400 border-slate-600"
                : "text-slate-500 border-slate-900/30 dark:text-slate-400 dark:border-slate-600",
            )}
          >
            <span>
              <Trans id="lUveJD" /* Empty folder */ />
            </span>
          </CenteredActions>
        </Column>
      ) : null}
    </Stack>
  );
};
