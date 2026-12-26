import { tooltip } from "../../../shared/ui/tooltip.js";
import { ChatItemActionsPanel } from "./ChatItemActionsPanel.jsx";
import { ChatItemPreview } from "./ChatItemPreview.jsx";

import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.jsx";
import { SmallWarningTriangleIcon } from "../../../shared/icons/SmallWarningTriangleIcon.jsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.jsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.jsx";

import { i18n } from "@lingui/core";

import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";

import { Text } from "../../../shared/ui/Text.jsx";

import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.jsx";

import { InlineTitleTextArea } from "../ui/InlineTitleTextArea.jsx";
import { NewChatColumn, NewChatSection, ChatItemFrame } from "./ChatItemSelectPanelElements.jsx";

function ChatItemLeadingControl({
  loading,
  thin,
  onCheck,
  chat,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
}) {
  if (loading)
    return (
      <CenteredRow shrinkNone box={thin ? "4" : "9"}>
        <LoadingSpinner />
      </CenteredRow>
    );
  if (onCheck)
    return (
      <div
        data-element-id="chat-item-select-panel"
        className={""}
        onClick={(event) => event.stopPropagation()}
      >
        <div data-element-id="chat-item-select-button" onClick={(event) => onCheck(chat, event)}>
          <div className="pointer-events-none">
            <CheckboxField
              data-element-id="chat-item-select-checkbox"
              type="checkbox"
              checked={checked}
              onChange={() => {}}
            />
          </div>
        </div>
      </div>
    );
  if (thin) return null;
  return (
    <div className="text-gray-300 flex-shrink-0">
      {chat.character?.avatarURL ? (
        <ResolvedImageAndCharacterAvatar character={chat.character} size="rounded-medium" />
      ) : overrideBotAvatarURL ? (
        <ModelAndProviderIcons size="rounded-medium" defaultURL={overrideBotAvatarURL} />
      ) : (
        <ModelAndProviderIcons
          size="rounded-medium"
          model={chat.model}
          defaultURL={chat.modelInfo?.iconUrl || fallbackAvatarURL}
        />
      )}
    </div>
  );
}

export function ChatItemSelectPanel({
  selected,
  chat,
  isRenaming,
  onSelect,
  resolvedSidebarTheme,
  thin,
  loading,
  onCheck,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
  titleInputRef,
  chatTitle,
  saveTitle,
  cancelRename,
  setChatTitle,
  highlightedTitle,
  syncFailureReason,
  getSyncFailureLabel,
  onDelete,
  toggleFavorite,
  onUnarchive,
  startRenaming,
  onOpenTagsPopup,
  onMoveToFolder,
  onDuplicate,
  onArchive,
  onExport,
  showShareMenu,
  onOpenShareChatPopup,
  onSelectTag,
  highlightedPreview,
}) {
  return (
    <ChatItemFrame
      data-element-id={`${selected ? "selected" : "custom"}-chat-item`}
      data-element-key={chat.id}
      onClick={() => {
        if (!isRenaming) {
          onSelect?.(chat);
        }
      }}
      rounded={thin ? "lg" : "xl"}
      className={joinClassNames(
        resolvedSidebarTheme === "always-dark"
          ? selected
            ? "bg-white/20 text-white"
            : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
          : selected
            ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
            : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20",
      )}
      role="button"
      tabIndex="0"
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " ") {
          event.preventDefault();
          event.currentTarget?.click();
        }
      }}
    >
      <ChatItemLeadingControl
        loading={loading}
        thin={thin}
        onCheck={onCheck}
        chat={chat}
        checked={checked}
        overrideBotAvatarURL={overrideBotAvatarURL}
        fallbackAvatarURL={fallbackAvatarURL}
      />
      <NewChatColumn>
        <CenteredRow gap="2.5">
          {isRenaming ? (
            <InlineTitleTextArea
              data-element-id="chat-item-title-textarea"
              dir="auto"
              type="text"
              ref={titleInputRef}
              value={chatTitle}
              onMouseDown={(event) => {
                event.stopPropagation();
              }}
              onTouchStart={(event) => {
                event.stopPropagation();
              }}
              onKeyDown={(event) => {
                event.stopPropagation();
                if (event.key === "Enter") {
                  event.preventDefault();
                  saveTitle();
                }
                if (event.key === "Escape") {
                  event.preventDefault();
                  cancelRename();
                }
              }}
              onChange={(event) => setChatTitle(event.target.value)}
              className={joinClassNames(
                "px-0.5 py-px ring-2 ring-blue-600 focus:ring-2",
                resolvedSidebarTheme === "always-dark"
                  ? "text-white bg-gray-900"
                  : "selection:bg-blue-300 dark:selection:bg-blue-800 text-slate-900 bg-white dark:text-white dark:bg-gray-900",
              )}
            />
          ) : (
            <NewChatSection weight={selected ? "semibold" : "normal"} italic={!chat.title}>
              {highlightedTitle ||
                chatTitle ||
                i18n._({
                  id: "q2-WzE" /* New Chat */,
                })}
            </NewChatSection>
          )}
          {syncFailureReason ? (
            <Text
              shrinkNone
              tone="error"
              role="img"
              aria-label={getSyncFailureLabel()}
              {...tooltip(getSyncFailureLabel())}
            >
              <SmallWarningTriangleIcon className="w-4 h-4" />
            </Text>
          ) : null}
          <Row justify="start" gap="1.5">
            {isRenaming ? (
              <CenteredRow gapX="0.5">
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-confirm-button"
                  icon={CheckIcon}
                  onClick={saveTitle}
                  size="small"
                  aria-label={i18n._({
                    id: "WADQsp" /* Confirm changes */,
                  })}
                />
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-cancel-button"
                  icon={CloseIcon}
                  onClick={cancelRename}
                  size="small"
                  aria-label={i18n._({
                    id: "ifkrYE" /* Cancel changes */,
                  })}
                />
              </CenteredRow>
            ) : (
              <ChatItemActionsPanel
                onDelete={onDelete}
                chat={chat}
                resolvedSidebarTheme={resolvedSidebarTheme}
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
              />
            )}
          </Row>
        </CenteredRow>
        {thin ? null : (
          <ChatItemPreview
            chat={chat}
            onSelectTag={onSelectTag}
            resolvedSidebarTheme={resolvedSidebarTheme}
            highlightedPreview={highlightedPreview}
          />
        )}
      </NewChatColumn>
    </ChatItemFrame>
  );
}
