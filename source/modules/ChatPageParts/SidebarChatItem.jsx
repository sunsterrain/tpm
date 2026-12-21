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
    let [flag, setFlag] = React.useState(false),
      [state, setState] = React.useState(
        chat.title ||
          i18n._({
            id: "q2-WzE",
          }),
      ),
      ref = React.useRef(null);
    React.useEffect(() => {
      setState(
        chat.title ||
          i18n._({
            id: "q2-WzE",
          }),
      );
    }, [chat.title]);
    let helper = (event) => {
        onToggleFavorite?.(chat);
        event.preventDefault();
        event.stopPropagation();
      },
      helper2 = () => {
        setFlag(true);
        setTimeout(() => {
          ref.current.focus();
          ref.current.setSelectionRange(state?.length || 0, state?.length || 0);
        }, 100);
      },
      helper3 = () => {
        setFlag(false);
        setState(chat.title);
      },
      helper4 = () => {
        if (state) {
          setFlag(false);
          onEditName(chat.id, state);
        }
      },
      [value] = SidebarThemeHook(FOLLOW_APP_THEME),
      helper5 = () =>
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
            S: flag,
            onSelect,
            z: value,
            thin,
            loading,
            onCheck,
            checked,
            overrideBotAvatarURL,
            fallbackAvatarURL,
            A: ref,
            M: state,
            R: helper4,
            U: helper3,
            I: setState,
            highlightedTitle,
            syncFailureReason,
            F: helper5,
            onDelete,
            P: helper,
            onUnarchive,
            D: helper2,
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
