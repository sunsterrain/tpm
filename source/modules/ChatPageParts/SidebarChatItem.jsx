import { renderChatItemSelectPanel } from "./SidebarChatItemViews/ChatItemSelectPanel.jsx";
import * as React from "react";
import { Locale, SidebarThemeHookApi, ApplicationConstantsApi, ChatUtilitiesApi, DepthView, LoadingSpinnerApi, ResolvedImageAndCharacterAvatarApi, ModelAndProviderIconsApi, ReactTextareaAutosize, AccountSection8, SidebarIconButtonSection1, CheckIconApi, CloseIconApi, HeadlessuiReact, ConfirmationButtonApi, TrashIconApi, StarFilledIconApi, StarOutlineIconApi, MoreVerticalIconApi, HeadlessuiReact5, ArchiveBoxIconApi, Translation, EditPencilIconApi, TagIconApi, WidthHeightView22, OverlappingSquaresIconApi, SkillInstallationDialogSection1, WidthHeightView18, ClockSearchAndUtilityIconsSection6, DateTimeFormattingApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function createSidebarChatItem() {
  return (0, React.memo)(function ({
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
    depth = 0
  }) {
    let [S, L] = (0, React.useState)(false),
      [M, I] = (0, React.useState)(chat.title || Locale.f._({
        id: "q2-WzE"
      })),
      A = (0, React.useRef)(null);
    (0, React.useEffect)(() => {
      I(chat.title || Locale.f._({
        id: "q2-WzE"
      }));
    }, [chat.title]);
    let P = t => {
        onToggleFavorite?.(chat), t.preventDefault(), t.stopPropagation();
      },
      D = () => {
        L(true), setTimeout(() => {
          A.current.focus(), A.current.setSelectionRange(M?.length || 0, M?.length || 0);
        }, 100);
      },
      U = () => {
        L(false), I(chat.title);
      },
      R = () => {
        M && (L(false), onEditName(chat.id, M));
      },
      [z] = (0, SidebarThemeHookApi.f)(ApplicationConstantsApi.$),
      F = () => "too_large" === syncFailureReason ? Locale.f._({
        id: "JaOTT3"
      }) : Locale.f._({
        id: "PagRX_"
      });
    return <ReactJsxRuntime.Fragment>
        {<div data-element-id={"sidebar-chat-item"} data-element-key={chat.id} className={(0, ChatUtilitiesApi.joinClassNames)("relative justify-start items-start gap-x-2 inline-flex transition-colors group text-sm font-medium w-full select-none min-h-full", thin ? "rounded-lg" : "rounded-xl")} style={{
        paddingInlineStart: `calc(${16 * depth}px)`
      }}>
            {[<DepthView depth={depth} />, renderChatItemSelectPanel({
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
          highlightedPreview
        })]}
          </div>}
      </ReactJsxRuntime.Fragment>;
  });
}
