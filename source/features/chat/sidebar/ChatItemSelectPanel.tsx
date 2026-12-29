import type { ComponentProps, MouseEvent, ReactNode } from "react";

import { tooltip } from "../../../shared/ui/tooltip.ts";
import { ChatItemActionsPanel } from "./ChatItemActionsPanel.tsx";
import type { ChatItemActions } from "./ChatItemMenuActions.tsx";
import { ChatItemPreview } from "./ChatItemPreview.tsx";
import type { ChatRenaming } from "./useChatRenaming.ts";

import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { SidebarThemedIconButton } from "../../settings/ui/SidebarIconButton.tsx";
import { SmallWarningTriangleIcon } from "../../../shared/icons/SmallWarningTriangleIcon.tsx";
import { ModelAndProviderIcons } from "../../models/ModelAndProviderIcons.tsx";
import { ResolvedImageAndCharacterAvatar } from "../../attachments/ResolvedImageAndCharacterAvatar.tsx";

import { i18n } from "@lingui/core";

import { CheckboxField } from "../../../shared/ui/fields/CheckboxField.tsx";

import { InlineTitleTextArea } from "../ui/InlineTitleTextArea.tsx";

import type { Chat } from "../../../shared/types";

interface ChatItemLeadingControlProps {
  loading?: boolean;
  thin: boolean;
  onCheck?: ((chat: Chat, event: MouseEvent<HTMLDivElement>) => void) | null;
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
      <div
        className={`flex items-center justify-center flex-shrink-0 ${thin ? "h-4 w-4" : "h-9 w-9"}`}
      >
        <LoadingSpinner />
      </div>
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
    <div className="flex-shrink-0 text-gray-300">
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

interface ChatItemSelectPanelProps {
  selected: boolean;
  chat: Chat;
  renaming: ChatRenaming;
  actions: ChatItemActions;
  onSelect?: (chat: Chat) => void;
  resolvedSidebarTheme: string;
  thin: boolean;
  loading?: boolean;
  onCheck?: ((chat: Chat, event: MouseEvent<HTMLDivElement>) => void) | null;
  checked: boolean;
  overrideBotAvatarURL: string;
  fallbackAvatarURL: string;
  highlightedTitle: ReactNode;
  highlightedPreview: ReactNode;
  syncFailureLabel: string | null;
  showShareMenu: boolean;
  onSelectTag: (tag: string) => void;
}

export function ChatItemSelectPanel({
  selected,
  chat,
  renaming,
  actions,
  onSelect,
  resolvedSidebarTheme,
  thin,
  loading,
  onCheck,
  checked,
  overrideBotAvatarURL,
  fallbackAvatarURL,
  highlightedTitle,
  highlightedPreview,
  syncFailureLabel,
  showShareMenu,
  onSelectTag,
}: ChatItemSelectPanelProps) {
  return (
    <ChatItemFrame
      data-element-id={`${selected ? "selected" : "custom"}-chat-item`}
      data-element-key={chat.id}
      onClick={() => {
        if (!renaming.isRenaming) {
          onSelect?.(chat);
        }
      }}
      className={thin ? "rounded-lg" : "rounded-xl"}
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
      <div className="flex flex-col gap-y-1 text-start w-full min-w-0">
        <div className="flex items-center justify-center gap-2.5">
          {renaming.isRenaming ? (
            <InlineTitleTextArea
              data-element-id="chat-item-title-textarea"
              dir="auto"
              type="text"
              ref={renaming.titleInputRef}
              value={renaming.chatTitle}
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
                  renaming.saveTitle();
                }
                if (event.key === "Escape") {
                  event.preventDefault();
                  renaming.cancelRename();
                }
              }}
              onChange={(event) => renaming.setChatTitle(event.target.value)}
              className="py-px px-0.5 focus:ring-2 ring-2 ring-blue-600"
              alwaysDark={resolvedSidebarTheme === "always-dark"}
            />
          ) : (
            <div
              className={`w-full text-sm truncate [unicode-bidi:plaintext] ${selected ? "font-semibold" : "font-normal"} ${!chat.title ? "italic" : ""}`}
            >
              {highlightedTitle || renaming.chatTitle || i18n._("New Chat")}
            </div>
          )}
          {syncFailureLabel ? (
            <span
              className="flex-shrink-0 text-red-500"
              role="img"
              aria-label={syncFailureLabel}
              {...tooltip(syncFailureLabel)}
            >
              <SmallWarningTriangleIcon className="w-4 h-4" />
            </span>
          ) : null}
          <div className="flex items-center justify-start gap-1.5">
            {renaming.isRenaming ? (
              <div className="flex items-center justify-center gap-x-0.5">
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-confirm-button"
                  icon={CheckIcon}
                  onClick={renaming.saveTitle}
                  size="small"
                  aria-label={i18n._("Confirm changes")}
                />
                <SidebarThemedIconButton
                  data-element-id="chat-item-title-cancel-button"
                  icon={CloseIcon}
                  onClick={renaming.cancelRename}
                  size="small"
                  aria-label={i18n._("Cancel changes")}
                />
              </div>
            ) : (
              <ChatItemActionsPanel
                chat={chat}
                actions={actions}
                resolvedSidebarTheme={resolvedSidebarTheme}
                showShareMenu={showShareMenu}
              />
            )}
          </div>
        </div>
        {thin ? null : (
          <ChatItemPreview
            chat={chat}
            onSelectTag={onSelectTag}
            resolvedSidebarTheme={resolvedSidebarTheme}
            highlightedPreview={highlightedPreview}
          />
        )}
      </div>
    </ChatItemFrame>
  );
}

type ChatItemFrameProps = Omit<ComponentProps<"div">, "alwaysDark" | "selected" | "tabIndex"> & {
  alwaysDark: boolean;
  selected: boolean;
  tabIndex?: any;
};

function ChatItemFrame({ alwaysDark, selected, className, ...props }: ChatItemFrameProps) {
  return (
    <div
      className={`flex items-center justify-start w-full min-w-0 p-2 text-sm gap-x-2 group cursor-default ${
        alwaysDark
          ? selected
            ? "bg-white/20 text-white"
            : "text-white pointer-fine:hover:bg-white/10 sm:active:bg-white/20"
          : selected
            ? "bg-slate-900/15 text-slate-900 dark:bg-white/20 dark:text-white"
            : "pointer-fine:hover:bg-slate-900/10 sm:active:bg-slate-900/15 dark:text-white pointer-fine:dark:hover:bg-white/10 sm:dark:active:bg-white/20"
      } ${className ?? ""}`}
      {...props}
    />
  );
}
