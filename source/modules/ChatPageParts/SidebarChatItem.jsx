import { ChatItemSelectPanel } from "./SidebarChatItemViews/ChatItemSelectPanel.jsx";
import { memo, useEffect, useRef, useState } from "react";
import { FolderDepthLines } from "../ChatPage.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { useResolvedSidebarTheme } from "../state/SidebarThemeHook.jsx";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
export function createSidebarChatItem() {
  return memo(function ({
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
  }) {
    const [isRenaming, setIsRenaming] = useState(false);
    const [chatTitle, setChatTitle] = useState(
      chat.title ||
        i18n._({
          id: "q2-WzE" /* New Chat */,
        }),
    );
    const titleInputRef = useRef(null);
    useEffect(() => {
      setChatTitle(
        chat.title ||
          i18n._({
            id: "q2-WzE" /* New Chat */,
          }),
      );
    }, [chat.title]);
    const handleGlobal = (event) => {
      onToggleFavorite?.(chat);
      event.preventDefault();
      event.stopPropagation();
    };
    const updateFlag = () => {
      setIsRenaming(true);
      setTimeout(() => {
        titleInputRef.current.focus();
        titleInputRef.current.setSelectionRange(
          chatTitle?.length || 0,
          chatTitle?.length || 0,
        );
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
        <Stack
          data-element-id="sidebar-chat-item"
          data-element-key={chat.id}
          layout="inline"
          align="start"
          justify="start"
          fullWidth
          position="relative"
          textSize="sm"
          weight="medium"
          gapX="2"
          group
          className={joinClassNames(
            "transition-colors select-none min-h-full",
            thin ? "rounded-lg" : "rounded-xl",
          )}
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
            setState={setChatTitle}
            highlightedTitle={highlightedTitle}
            syncFailureReason={syncFailureReason}
            getSyncFailureLabel={getSyncFailureLabel}
            onDelete={onDelete}
            handleGlobal={handleGlobal}
            onUnarchive={onUnarchive}
            updateFlag={updateFlag}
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
        </Stack>
      </>
    );
  });
}
