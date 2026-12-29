import { Box } from "../../../shared/ui/Box.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChatItemActionsPanel } from "./ChatItemActionsPanel.tsx";
import { ChatItemPreview } from "./ChatItemPreview.tsx";

import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { SmallWarningTriangleIcon } from "../../../shared/icons/SmallWarningTriangleIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";

import { i18n } from "@lingui/core";

import { CenteredRow } from "../../../shared/ui/CenteredRow.tsx";
import { Row } from "../../../shared/ui/Row.tsx";

import { Text } from "../../../shared/ui/Text.tsx";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.tsx";

import { InlineTitleTextArea } from "../ui/InlineTitleTextArea.tsx";
import { NewChatColumn, NewChatSection, ChatItemFrame } from "./ChatItemSelectPanelElements.tsx";
import type { Chat } from "../../../shared/types";
import type { MouseEvent, MouseEventHandler, ReactNode, RefObject } from "react";

interface ChatItemLeadingControlProps {
  loading: boolean;
  thin: boolean;
  onCheck: (chat: Chat, event: MouseEvent<HTMLDivElement>) => void;
  chat: Chat;
  checked: boolean;
  overrideBotAvatarURL: string;
  fallbackAvatarURL: string;
}

function ChatItemLeadingControl({
  loading,
  thin,
  onCheck,
  chat,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
}: ChatItemLeadingControlProps) {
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
          <Box clickThrough>
            <CheckboxField
              data-element-id="chat-item-select-checkbox"
              type="checkbox"
              checked={checked}
              onChange={() => {}}
            />
          </Box>
        </div>
      </div>
    );
  if (thin) return null;
  return (
    <Box shrinkNone tone="grayPale">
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
    </Box>
  );
}

interface ChatItemSelectPanelProps {
  selected: boolean;
  chat: Chat;
  isRenaming: boolean;
  onSelect: (chat: Chat) => void;
  resolvedSidebarTheme: string;
  thin: boolean;
  loading: boolean;
  onCheck: (chat: Chat, event: MouseEvent<HTMLDivElement>) => void;
  checked: boolean;
  overrideBotAvatarURL: string;
  fallbackAvatarURL: string;
  titleInputRef: RefObject<any>;
  chatTitle: ReactNode;
  saveTitle: () => void;
  cancelRename: () => void;
  setChatTitle: (value: string) => void;
  highlightedTitle: boolean;
  syncFailureReason: boolean;
  getSyncFailureLabel: () => string;
  onDelete: (id: string) => void;
  toggleFavorite: MouseEventHandler<HTMLButtonElement>;
  onUnarchive: (id: string) => void;
  startRenaming: MouseEventHandler<HTMLButtonElement>;
  onOpenTagsPopup: (chat: Chat) => void;
  onMoveToFolder: (chat: Chat) => void;
  onDuplicate: (id: string) => void;
  onArchive: (id: string) => void;
  onExport: (id: string) => void;
  showShareMenu: boolean;
  onOpenShareChatPopup: (id: string) => void;
  onSelectTag: (tag: string) => void;
  highlightedPreview: boolean;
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
}: ChatItemSelectPanelProps) {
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
      alwaysDark={resolvedSidebarTheme === "always-dark"}
      selected={selected}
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
              py="px"
              px="0.5"
              focusRing="2"
              ring="2"
              ringLine="blue-600"
              alwaysDark={resolvedSidebarTheme === "always-dark"}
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
              <SmallWarningTriangleIcon size="4" />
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
