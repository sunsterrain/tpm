import { ChatItemSelectPanel } from "./ChatItemSelectPanel.tsx";
import { memo, useEffect, useRef, useState } from "react";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { i18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { MouseEvent } from "react";

function SidebarChatItemFrame(props: StackProps) {
  return (
    <Stack
      layout="inline"
      align="start"
      justify="start"
      fullWidth
      position="relative"
      textSize="sm"
      weight="medium"
      gapX="2"
      group
      transition="colors"
      unselectable
      className="min-h-full"
      {...props}
    />
  );
}

interface SidebarChatItemProps {
  chat: any;
  onMoveToFolder?: any;
  thin?: any;
  onEditName?: any;
  onDelete?: any;
  onArchive?: any;
  onUnarchive?: any;
  onSelect?: any;
  selected?: any;
  syncFailureReason?: any;
  highlightedTitle?: any;
  highlightedPreview?: any;
  onToggleFavorite?: ((...args: any[]) => void) | null | undefined;
  loading?: any;
  checked?: any;
  onCheck?: any;
  overrideBotAvatarURL?: any;
  fallbackAvatarURL?: string;
  onSelectTag?: any;
  onExport?: any;
  onDuplicate?: any;
  onOpenShareChatPopup?: any;
  onOpenTagsPopup?: any;
  showShareMenu?: boolean;
  depth?: number;
}

export const SidebarChatItem = memo(function SidebarChatItem({
  chat,
  onMoveToFolder,
  thin,
  onEditName,
  onDelete,
  onArchive,
  onUnarchive,
  onSelect,
  selected,
  syncFailureReason,
  highlightedTitle,
  highlightedPreview,
  onToggleFavorite,
  loading,
  checked,
  onCheck,
  overrideBotAvatarURL,
  fallbackAvatarURL = "/favicon-192x192.png",
  onSelectTag,
  onExport,
  onDuplicate,
  onOpenShareChatPopup,
  onOpenTagsPopup,
  showShareMenu = true,
  depth = 0,
}: SidebarChatItemProps) {
  const [isRenaming, setIsRenaming] = useState(false);
  const [chatTitle, setChatTitle] = useState(
    chat.title ||
      i18n._({
        id: "q2-WzE" /* New Chat */,
      }),
  );
  const titleInputRef = useRef<HTMLInputElement>(null!);
  useEffect(() => {
    setChatTitle(
      chat.title ||
        i18n._({
          id: "q2-WzE" /* New Chat */,
        }),
    );
  }, [chat.title]);
  const toggleFavorite = (event: MouseEvent<HTMLButtonElement>) => {
    onToggleFavorite?.(chat);
    event.preventDefault();
    event.stopPropagation();
  };
  const startRenaming = () => {
    setIsRenaming(true);
    setTimeout(() => {
      titleInputRef.current.focus();
      titleInputRef.current.setSelectionRange(chatTitle?.length || 0, chatTitle?.length || 0);
    }, 100);
  };
  const cancelRename = () => {
    setIsRenaming(false);
    setChatTitle(chat.title);
  };
  const saveTitle = () => {
    if (chatTitle) {
      setIsRenaming(false);
      onEditName(chat.id, chatTitle);
    }
  };
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  const getSyncFailureLabel = () =>
    syncFailureReason === "too_large"
      ? i18n._({
          id: "JaOTT3" /* This chat exceeds the sync size limit and could not be synced. Your local copy is still av... */,
        })
      : i18n._({
          id: "PagRX_" /* This chat could not be synced. Your local copy is still available. */,
        });
  return (
    <>
      <SidebarChatItemFrame
        data-element-id="sidebar-chat-item"
        data-element-key={chat.id}
        rounded={thin ? "lg" : "xl"}
        style={{
          paddingInlineStart: `calc(${16 * depth}px)`,
        }}
      >
        <FolderDepthLines depth={depth} />
        <ChatItemSelectPanel
          selected={selected}
          chat={chat}
          isRenaming={isRenaming}
          onSelect={onSelect}
          resolvedSidebarTheme={resolvedSidebarTheme}
          thin={thin}
          loading={loading}
          onCheck={onCheck}
          checked={checked}
          overrideBotAvatarURL={overrideBotAvatarURL}
          fallbackAvatarURL={fallbackAvatarURL}
          titleInputRef={titleInputRef}
          chatTitle={chatTitle}
          saveTitle={saveTitle}
          cancelRename={cancelRename}
          setChatTitle={setChatTitle}
          highlightedTitle={highlightedTitle}
          syncFailureReason={syncFailureReason}
          getSyncFailureLabel={getSyncFailureLabel}
          onDelete={onDelete}
          toggleFavorite={toggleFavorite}
          onUnarchive={onUnarchive}
          startRenaming={startRenaming}
          onOpenTagsPopup={onOpenTagsPopup}
          onMoveToFolder={onMoveToFolder}
          onDuplicate={onDuplicate}
          onArchive={onArchive}
          onExport={onExport}
          showShareMenu={showShareMenu}
          onOpenShareChatPopup={onOpenShareChatPopup}
          onSelectTag={onSelectTag}
          highlightedPreview={highlightedPreview}
        />
      </SidebarChatItemFrame>
    </>
  );
});
