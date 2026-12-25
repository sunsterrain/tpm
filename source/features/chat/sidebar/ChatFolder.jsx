import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { EditPencilIcon } from "../../../shared/icons/EditPencilIcon.jsx";
import { SettingsGearIcon } from "../../../shared/icons/SettingsGearIcon.jsx";
import { MoreVerticalIcon } from "../../../shared/icons/MoreVerticalIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { DocumentIcon } from "../../../shared/icons/DocumentIcon.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { FolderOpenIcon } from "./FolderOpenIcon.jsx";
import { FolderPlusIcon } from "./FolderPlusIcon.jsx";
import { FolderMoveIcon } from "./FolderMoveIcon.jsx";
import {
  PlusIcon,
  PaperclipIcon,
} from "../../../services/storage/ChatStorage.jsx";
import { SidebarThemedIconButton } from "../../../shared/ui/SidebarIconButton.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { FolderFilledIcon } from "../../agents/MemoryDetailDialog.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { i18n } from "@lingui/core";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { CompactMenuButton } from "../../../shared/ui/buttons/CompactMenuButton.jsx";
import { FolderMenuPanel } from "../../../shared/ui/menus/FolderMenuPanel.jsx";
import { FolderMenuTrigger } from "../../../shared/ui/buttons/FolderMenuTrigger.jsx";
import { InlineTitleTextArea } from "../../../shared/ui/fields/InlineTitleTextArea.jsx";
import {
  ChatFolderToggle,
  EmptyFolderCenteredActions,
  FolderChatCount,
  NewChatSection,
  UntitledRow,
} from "./ChatFolderElements.jsx";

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
  const [inputText, setInputText] = useState(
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
      title: inputText,
      updatedAt: new Date(),
      syncedAt: null,
    });
    setInputText(undefined);
    setShowCenteredRow(false);
  };
  const handleClick2 = () => {
    setInputText(undefined);
    setShowCenteredRow(false);
  };
  const startEditing = useCallback(() => {
    setShowCenteredRow(true);
    setInputText(folder.title);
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
        <ChatFolderToggle
          data-element-id="chat-folder-toggle-button"
          onClick={() => {
            if (!showCenteredRow) {
              setOpen(!open);
            }
          }}
        >
          {open ? (
            <FolderOpenIcon className="text-slate-400 h-6 w-6 flex-shrink-0" />
          ) : (
            <FolderFilledIcon className="text-slate-400 h-6 w-6 flex-shrink-0" />
          )}
          <UntitledRow>
            {showCenteredRow ? (
              <InlineTitleTextArea
                data-element-id="chat-folder-title-textarea"
                dir="auto"
                type="text"
                ref={ref}
                value={inputText === undefined ? folder.title : inputText}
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
                onChange={(event) => setInputText(event.target.value)}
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
                <FolderChatCount
                  className={
                    resolvedSidebarTheme === "always-dark"
                      ? "text-white/70 bg-white/10"
                      : "text-slate-900/70 bg-slate-900/10 dark:bg-white/10 dark:text-white/70"
                  }
                >
                  {folder.childrenCount ?? 0}
                </FolderChatCount>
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
          </UntitledRow>
        </ChatFolderToggle>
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
            <NewChatSection>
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
                <FolderMenuTrigger
                  data-element-id="chat-folder-menu-button"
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
                </FolderMenuTrigger>
                <PopTransition>
                  <FolderMenuPanel
                    data-element-id="chat-folder-menu"
                    modal={false}
                    anchor="bottom end"
                    className="ring-opacity-5"
                  >
                    <MenuItem>
                      <CompactMenuButton
                        data-element-id="chat-folder-new-subfolder-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          onAddNewFolder();
                        }}
                        menuFocus
                        tone="strong"
                      >
                        <FolderPlusIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="cD8LMQ" /* New Subfolder */ />
                      </CompactMenuButton>
                    </MenuItem>
                    {isChatFeatureEnabled(
                      "useProjectSettings",
                      chatRuntimeContext.serverHostConfig?.chatFeatures,
                    ) ? (
                      <MenuItem>
                        <CompactMenuButton
                          data-element-id="chat-folder-project-settings-menu-item"
                          onClick={(event) => {
                            event.stopPropagation();
                            onProjectSettingsClick(folder.id);
                          }}
                          menuFocus
                          tone="strong"
                        >
                          <SettingsGearIcon
                            className="me-2 h-4 w-4"
                            aria-hidden="true"
                          />
                          <Trans id="Wsk5pi" /* Project Settings */ />
                        </CompactMenuButton>
                      </MenuItem>
                    ) : null}
                    <MenuItem>
                      <CompactMenuButton
                        data-element-id="chat-folder-rename-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          startEditing();
                        }}
                        menuFocus
                        tone="strong"
                      >
                        <EditPencilIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="2wxgft" /* Rename */ />
                      </CompactMenuButton>
                    </MenuItem>
                    {onMoveToFolder ? (
                      <MenuItem>
                        <CompactMenuButton
                          data-element-id="chat-folder-move-menu-item"
                          onClick={(event) => {
                            event.stopPropagation();
                            onMoveToFolder(folder);
                          }}
                          menuFocus
                          tone="strong"
                        >
                          <FolderMoveIcon
                            className="me-2 h-4 w-4"
                            aria-hidden="true"
                          />
                          <Trans id="_DMBqC" /* Move To Folder */ />
                        </CompactMenuButton>
                      </MenuItem>
                    ) : null}
                    <MenuItem>
                      <CompactMenuButton
                        data-element-id="chat-folder-delete-menu-item"
                        onClick={(event) => {
                          event.stopPropagation();
                          onDeleteFolder?.(folder);
                        }}
                        tone="red"
                        className="data-[focus]:bg-red-600 data-[focus]:text-white"
                      >
                        <TrashIcon
                          className="me-2 h-4 w-4"
                          aria-hidden="true"
                        />
                        <Trans id="cnGeoo" /* Delete */ />
                      </CompactMenuButton>
                    </MenuItem>
                  </FolderMenuPanel>
                </PopTransition>
              </Dropdown>
            </NewChatSection>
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
          <EmptyFolderCenteredActions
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
          </EmptyFolderCenteredActions>
        </Column>
      ) : null}
    </Stack>
  );
};
