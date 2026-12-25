import { TrashIcon } from "../icons/TrashIcon.jsx";
import { EditPencilIcon } from "../icons/EditPencilIcon.jsx";
import { SettingsGearIcon } from "../icons/SettingsGearIcon.jsx";
import { MoreVerticalIcon } from "../icons/MoreVerticalIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { DocumentIcon } from "../icons/DocumentIcon.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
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
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { GrowingTextArea } from "../components/ui/GrowingTextArea.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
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
          padding="y2"
          ps="2"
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
            align="start"
            className="space-y-1"
            fullWidth
            minZero
            extraClassName="justify-center"
          >
            {showCenteredRow ? (
              <GrowingTextArea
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
                text="fine"
                rounded="sm"
                fullWidth
                weight="medium"
                noBorder
                className={joinClassNames(
                  "px-0.5 py-px ring-2 ring-blue-600 focus:ring-2",
                  resolvedSidebarTheme === "always-dark"
                    ? "text-white bg-gray-900"
                    : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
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
                  ms="1"
                  justify="center"
                  className={
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70 bg-white/10"
                      : "text-slate-900/70 bg-slate-900/10 dark:bg-white/10 dark:text-white/70"
                  }
                >
                  {folder.childrenCount ?? 0}
                </InlineRow>
                {folder.settings?.assignedAgentID ||
                model ||
                folder.settings?.systemMessage?.length ||
                folder.settings?.files?.length ? (
                  <Row gap="0.5" ms="2" opacity="muted">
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
            <CenteredRow gapX="0" gapXSm="0.5" pe="2">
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
            <Stack
              layout="row"
              align="center"
              justify="center"
              gapX="0.5"
              transition="some"
              pe="2"
              className="sm:opacity-0 group-hover:opacity-100"
            >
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
              <Dropdown position="relative" layout="inline" align="start">
                <MenuTrigger
                  data-element-id="chat-folder-menu-button"
                  layout="rowCenter"
                  rounded="md"
                  transition="all"
                  padding="icon"
                  box="square"
                  cursor="default"
                  variant={
                    resolvedSidebarTheme === "always-dark"
                      ? "sidebarDark"
                      : "sidebar"
                  }
                  mutedText={
                    resolvedSidebarTheme === "always-dark" ? "light" : "sidebar"
                  }
                  onClick={(event) => event.stopPropagation()}
                >
                  <MoreVerticalIcon className="w-4 h-4" />
                </MenuTrigger>
                <PopTransition>
                  <MenuPanel
                    data-element-id="chat-folder-menu"
                    modal={false}
                    anchor="bottom end"
                    surface="popup"
                    rounded="xl"
                    padding="2"
                    layer="70"
                    className="ring-opacity-5"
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
                        tone="strong"
                        group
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
                          tone="strong"
                          group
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
                        tone="strong"
                        group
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
                          tone="strong"
                          group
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
                        tone="red"
                        group
                        className="data-[focus]:bg-red-600 data-[focus]:text-white"
                      >
                        <TrashIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="cnGeoo" /* Delete */ />
                      </Button>
                    </MenuItem>
                  </MenuPanel>
                </PopTransition>
              </Dropdown>
            </Stack>
          )}
        </div>
      </div>
      {open && folder.childrenCount === 0 ? (
        <Column
          data-element-id="chat-folder-empty-panel"
          position="relative"
          mt="1"
          ps="6"
          gapY={compactStyle ? undefined : "2"}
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
