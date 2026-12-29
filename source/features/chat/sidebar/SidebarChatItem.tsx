import type { Chat } from "../../../shared/types";
import type { ChatItemActions } from "./ChatItemMenuActions.tsx";
import { type ComponentProps, type MouseEvent, type ReactNode, memo } from "react";
import { ChatItemSelectPanel } from "./ChatItemSelectPanel.tsx";
import { FolderDepthLines } from "./FolderDepthLines.tsx";
import { FOLLOW_APP_THEME } from "../../../shared/constants/ApplicationConstants.ts";
import { useResolvedSidebarTheme } from "../../settings/useResolvedSidebarTheme.ts";
import { useChatRenaming } from "./useChatRenaming.ts";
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
  chat: Chat;
  onMoveToFolder?: (chat: any) => void;
  thin?: any;
  onEditName?: (chatID: string, title: string) => void;
  onDelete?: ChatItemActions["onDelete"];
  onArchive?: any;
  onUnarchive?: any;
  onSelect?: (chat: any) => void;
  selected?: any;
  syncFailureReason?: string | null;
  highlightedTitle?: ReactNode;
  highlightedPreview?: ReactNode;
  onToggleFavorite?: ((chat: any) => void) | null;
  loading?: boolean;
  checked?: any;
  onCheck?: ((listedChat: Chat, event: MouseEvent<HTMLDivElement>) => void) | null;
  overrideBotAvatarURL?: any;
  fallbackAvatarURL?: string;
  onSelectTag?: any;
  onExport?: ChatItemActions["onExport"];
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
  const renaming = useChatRenaming(chat, onEditName);
  const toggleFavorite = (event: MouseEvent<HTMLButtonElement>) => {
    onToggleFavorite?.(chat);
    event.preventDefault();
    event.stopPropagation();
  };
  const [resolvedSidebarTheme] = useResolvedSidebarTheme(FOLLOW_APP_THEME);
  let syncFailureLabel: string | null = null;
  if (syncFailureReason) {
    syncFailureLabel =
      syncFailureReason === "too_large"
        ? i18n._(
            "This chat exceeds the sync size limit and could not be synced. Your local copy is still available.",
          )
        : i18n._("This chat could not be synced. Your local copy is still available.");
  }
  return (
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
        renaming={renaming}
        actions={{
          onDelete,
          toggleFavorite,
          startRenaming: renaming.startRenaming,
          onOpenTagsPopup,
          onMoveToFolder,
          onDuplicate,
          onArchive,
          onUnarchive,
          onExport,
          onOpenShareChatPopup,
        }}
        onSelect={onSelect}
        resolvedSidebarTheme={resolvedSidebarTheme}
        thin={thin}
        loading={loading}
        onCheck={onCheck}
        checked={checked}
        overrideBotAvatarURL={overrideBotAvatarURL}
        fallbackAvatarURL={fallbackAvatarURL}
        highlightedTitle={highlightedTitle}
        highlightedPreview={highlightedPreview}
        syncFailureLabel={syncFailureLabel}
        showShareMenu={showShareMenu}
        onSelectTag={onSelectTag}
      />
    </SidebarChatItemFrame>
  );
});
