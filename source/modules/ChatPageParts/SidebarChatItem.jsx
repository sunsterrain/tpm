import { renderChatItemSelectPanel } from "./SidebarChatItemViews/ChatItemSelectPanel.jsx";
import * as React from "react";
import { DepthView } from "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { FOLLOW_APP_THEME } from "../state/ApplicationConstants.jsx";
import { SidebarThemeHook } from "../state/SidebarThemeHook.jsx";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function createSidebarChatItem() {
  return React.memo(function ({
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
    let [S, L] = React.useState(false),
      [M, I] = React.useState(
        chat.title ||
          i18n._({
            id: "q2-WzE",
          }),
      ),
      A = React.useRef(null);
    React.useEffect(() => {
      I(
        chat.title ||
          i18n._({
            id: "q2-WzE",
          }),
      );
    }, [chat.title]);
    let P = (t) => {
        onToggleFavorite?.(chat);
        t.preventDefault();
        t.stopPropagation();
      },
      D = () => {
        L(true);
        setTimeout(() => {
          A.current.focus();
          A.current.setSelectionRange(M?.length || 0, M?.length || 0);
        }, 100);
      },
      U = () => {
        L(false);
        I(chat.title);
      },
      R = () => {
        if (M) {
          L(false);
          onEditName(chat.id, M);
        }
      },
      [z] = SidebarThemeHook(FOLLOW_APP_THEME),
      F = () =>
        "too_large" === syncFailureReason
          ? i18n._({
              id: "JaOTT3",
            })
          : i18n._({
              id: "PagRX_",
            });
    return (
      <ReactJsxRuntime.Fragment>
        <div
          data-element-id="sidebar-chat-item"
          data-element-key={chat.id}
          className={joinClassNames(
            "relative justify-start items-start gap-x-2 inline-flex transition-colors group text-sm font-medium w-full select-none min-h-full",
            thin ? "rounded-lg" : "rounded-xl",
          )}
          style={{
            paddingInlineStart: `calc(${16 * depth}px)`,
          }}
        >
          <DepthView depth={depth} />
          {renderChatItemSelectPanel({
            selected,
            chat,
            S,
            onSelect,
            z,
            thin,
            loading,
            onCheck,
            checked,
            overrideBotAvatarURL,
            fallbackAvatarURL,
            A,
            M,
            R,
            U,
            I,
            highlightedTitle,
            syncFailureReason,
            F,
            onDelete,
            P,
            onUnarchive,
            D,
            onOpenTagsPopup,
            onMoveToFolder,
            onDuplicate,
            onArchive,
            onExport,
            showShareMenu,
            onOpenShareChatPopup,
            onSelectTag,
            highlightedPreview,
          })}
        </div>
      </ReactJsxRuntime.Fragment>
    );
  });
}
