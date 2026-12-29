import { type ComponentProps, type MouseEvent, memo, useEffect, useRef, useState } from "react";
import { ChatItemSelectPanel } from "./ChatItemSelectPanel.tsx";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { i18n } from "@lingui/core";

function SidebarChatItemFrame({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`inline-flex items-start justify-start w-full relative text-sm font-medium gap-x-2 group transition-colors select-none min-h-full ${className ?? ""}`}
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
  const [chatTitle, setChatTitle] = useState(chat.title || i18n._("New Chat"));
  const titleInputRef = useRef<HTMLInputElement>(null!);
  useEffect(() => {
    setChatTitle(chat.title || i18n._("New Chat"));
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
      ? i18n._(
          "This chat exceeds the sync size limit and could not be synced. Your local copy is still available.",
        )
      : i18n._("This chat could not be synced. Your local copy is still available.");
  return (
    <>
      <SidebarChatItemFrame
        data-element-id="sidebar-chat-item"
        data-element-key={chat.id}
        className={thin ? "rounded-lg" : "rounded-xl"}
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
