import { ChatFolderHeader } from "./ChatFolderElements.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { useCallback, useEffect, useRef, useState } from "react";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { FolderOpenIcon } from "./FolderOpenIcon.tsx";
import { PlusIcon } from "../../../shared/icons/PlusIcon.tsx";
import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { FolderFilledIcon } from "../../../shared/icons/FolderFilledIcon.tsx";
import { localizeExamplesFolderTitle } from "../history/ExamplesFolderLocalization.ts";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { InlineRow } from "../../../shared/ui/InlineRow.tsx";
import { ChatFolderToggle, NewChatSection, UntitledRow } from "./ChatFolderElements.tsx";
import { FolderTitleInput } from "./FolderTitleInput.tsx";
import { FolderTitleLabel } from "./FolderTitleLabel.tsx";
import { FolderActionsMenu } from "./FolderActionsMenu.tsx";
import { EmptyFolderNote } from "./EmptyFolderNote.tsx";
import type { Folder } from "../../../shared/types";

interface ChatFolderProps {
  onEdit: (folder: Folder) => void;
  onDeleteFolder?: (folder: Folder) => void;
  onProjectSettingsClick?: (id: string) => void;
  onMoveToFolder?: (folder: Folder) => void;
  folder: Folder;
  dragHandle?: { listeners: Record<string, Function> | undefined; attributes: any };
  onAddNewChat?: () => void;
  onAddNewFolder?: () => void;
  getAgentByID: (() => void) | ((assignedAgentID: string) => void);
  depth?: number;
  isNewlyCreated?: boolean;
  onEditStarted?: () => void;
  open?: boolean;
  setOpen?: (open: boolean) => void;
  compactStyle?: boolean;
  onDelete?: () => void;
}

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
}: ChatFolderProps) => {
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [inputText, setInputText] = useState(
    folder?.title ||
      i18n._({
        id: "-VXUp8" /* New Project */,
      }),
  );
  const titleInputRef = useRef<HTMLInputElement>(null!);
  const spanRef = useRef<HTMLSpanElement | null>(null);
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
    setInputText(undefined!);
    setIsEditingTitle(false);
  };
  const cancelEditing = () => {
    setInputText(undefined!);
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
      style={{
        paddingInlineStart: `${16 * depth}px`,
      }}
    >
      <FolderDepthLines depth={depth} />
      <ChatFolderHeader
        data-element-id="chat-folder"
        alwaysDark={resolvedSidebarTheme === "always-dark"}
        isEditingTitle={isEditingTitle}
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
              setOpen!(!open);
            }
          }}
        >
          {open ? (
            <FolderOpenIcon size="6" shrinkNone tone="slate-400" />
          ) : (
            <FolderFilledIcon size="6" shrinkNone tone="slate-400" />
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
                  onAddNewChat!();
                  setOpen!(true);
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
      </ChatFolderHeader>
      <EmptyFolderNote
        open={open}
        folder={folder}
        compactStyle={compactStyle}
        resolvedSidebarTheme={resolvedSidebarTheme}
      />
    </Stack>
  );
};
