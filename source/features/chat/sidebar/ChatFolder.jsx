import { tooltip } from "../../../shared/ui/tooltip.js";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { FolderDepthLines } from "./FolderDepthLines.jsx";
import { FolderOpenIcon } from "./FolderOpenIcon.jsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.jsx";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.jsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.js";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.js";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { InlineRow } from "../../../shared/ui/InlineRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { ChatFolderToggle, NewChatSection, UntitledRow } from "./ChatFolderElements.jsx";
import { FolderTitleInput } from "./FolderTitleInput.jsx";
import { FolderTitleLabel } from "./FolderTitleLabel.jsx";
import { FolderActionsMenu } from "./FolderActionsMenu.jsx";
import { EmptyFolderNote } from "./EmptyFolderNote.jsx";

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
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [inputText, setInputText] = useState(
    folder?.title ||
      i18n._({
        id: "-VXUp8" /* New Project */,
      }),
  );
  const titleInputRef = useRef(null);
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
  const saveFolderTitle = () => {
    onEdit({
      ...folder,
      title: inputText,
      updatedAt: new Date(),
      syncedAt: null,
    });
    setInputText(undefined);
    setIsEditingTitle(false);
  };
  const cancelEditing = () => {
    setInputText(undefined);
    setIsEditingTitle(false);
  };
  const startEditing = useCallback(() => {
    setIsEditingTitle(true);
    setInputText(folder.title);
    setTimeout(() => {
      titleInputRef.current.focus();
      titleInputRef.current.setSelectionRange(0, folder.title?.length || 0);
    }, 100);
  }, [folder.title]);
  useEffect(() => {
    if (!(!isNewlyCreated || hasAutoStartedEditRef.current || isEditingTitle)) {
      hasAutoStartedEditRef.current = true;
      startEditing();
      onEditStarted?.();
    }
  }, [isNewlyCreated, isEditingTitle, onEditStarted, startEditing]);
  const folderTitle = localizeExamplesFolderTitle(folder);
  useEffect(() => {
    if (spanRef.current) {
      const titleElement = spanRef.current;
      setIsTitleTruncated(titleElement.scrollWidth > titleElement.clientWidth);
    }
  }, [folderTitle]);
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
          isEditingTitle ? null : "select-none touch-manipulation [-webkit-touch-callout:none]",
          "w-full flex items-center gap-x-1 justify-between h-fit sm:hover:rounded-lg group",
        )}
        {...(isEditingTitle
          ? undefined
          : {
              ...dragHandle?.attributes,
              ...dragHandle?.listeners,
            })}
      >
        <ChatFolderToggle
          data-element-id="chat-folder-toggle-button"
          onClick={() => {
            if (!isEditingTitle) {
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
            {isEditingTitle ? (
              <FolderTitleInput
                titleInputRef={titleInputRef}
                inputText={inputText}
                folder={folder}
                saveFolderTitle={saveFolderTitle}
                cancelEditing={cancelEditing}
                setInputText={setInputText}
                resolvedSidebarTheme={resolvedSidebarTheme}
              />
            ) : (
              <InlineRow scale="sm" weight="medium" fullWidth>
                <FolderTitleLabel
                  spanRef={spanRef}
                  isTitleTruncated={isTitleTruncated}
                  folderTitle={folderTitle}
                  resolvedSidebarTheme={resolvedSidebarTheme}
                  folder={folder}
                  model={model}
                  getAgentByID={getAgentByID}
                />
              </InlineRow>
            )}
          </UntitledRow>
        </ChatFolderToggle>
        <div>
          {isEditingTitle ? (
            <CenteredRow gapX="0" gapXSm="0.5" pe="2">
              <SidebarThemedIconButton
                data-element-id="chat-folder-title-confirm-button"
                onClick={saveFolderTitle}
                icon={CheckIcon}
                aria-label={i18n._({
                  id: "WADQsp" /* Confirm changes */,
                })}
                size="small"
              />
              <SidebarThemedIconButton
                data-element-id="chat-folder-title-cancel-button"
                onClick={cancelEditing}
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
                {...tooltip(
                  i18n._({
                    id: "q2-WzE" /* New Chat */,
                  }),
                )}
                aria-label={i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
                size="small"
              />
              <FolderActionsMenu
                resolvedSidebarTheme={resolvedSidebarTheme}
                onAddNewFolder={onAddNewFolder}
                chatRuntimeContext={chatRuntimeContext}
                onProjectSettingsClick={onProjectSettingsClick}
                folder={folder}
                startEditing={startEditing}
                onMoveToFolder={onMoveToFolder}
                onDeleteFolder={onDeleteFolder}
              />
            </NewChatSection>
          )}
        </div>
      </div>
      <EmptyFolderNote
        open={open}
        folder={folder}
        compactStyle={compactStyle}
        resolvedSidebarTheme={resolvedSidebarTheme}
      />
    </Stack>
  );
};
