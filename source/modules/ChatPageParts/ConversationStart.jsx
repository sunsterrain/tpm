import { PinFilledIcon } from "../icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../icons/PinOutlineIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import {
  EMPTY_PINNED_MESSAGES,
  emptyEstimatedCost,
  useKeyboardShortcuts2,
  useHiddenButtons,
  useShowEstimatedCost,
  useShowContextLengthIndicator,
  useShortcutRenderer,
  conversationStartActions,
  ChatVerifiedIcon,
  FillSecondaryfillView2,
  PinIcon,
  InfoIcon,
  CommentAlertIcon,
  messageActionLabels,
  PlatformShortcut,
} from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { ContextUsageCalculator } from "../chat/ContextUsageCalculator.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import {
  keyboardShortcuts,
  defaultUnpinnedActions,
  isChatFeatureEnabled,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { useKeyboardShortcut } from "./useKeyboardShortcut.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { HostConfigSmallView } from "./HostConfigSmallView.jsx";
import { ChatMinimap } from "./ChatMinimap.jsx";
export function createConversationStart() {
  return React.memo(function ({
    modelInfo,
    showCostEstimation,
    messages,
    pinnedMessages = EMPTY_PINNED_MESSAGES,
    onOpenPinnedMessages,
    showBuyButton,
    hasSaleBuyButton = false,
    estimatedCost = emptyEstimatedCost,
    onMessageSelected,
    chatTitle,
    userProfilePicURL,
    selectedMultimodelIDs,
    onShareChat,
    onResetChat,
    onClearContext,
    isTemporaryChat,
    setIsTemporaryChat,
    showTemporaryChatToggle,
    persisted,
    onRegenerateTitleClicked,
    currentFolder,
    selectMode = false,
    onToggleSelectMode,
    isChatInfoOpen,
    onToggleChatInfo,
  }) {
    let [keyboardShortcuts2] = useKeyboardShortcuts2(keyboardShortcuts),
      [hiddenButtons, setHiddenButtons] = useHiddenButtons(
        defaultUnpinnedActions,
      ),
      I = useChatRuntimeContext(),
      { chatFeatures } = I.serverHostConfig || {},
      [showEstimatedCost] = useShowEstimatedCost(false),
      [showContextLengthIndicator] = useShowContextLengthIndicator(true),
      { renderShortcut } = useShortcutRenderer(),
      { i18n } = useLingui(),
      [R, z] = React.useState(false),
      F = {
        ...keyboardShortcuts,
        ...keyboardShortcuts2,
      },
      B = React.useRef(null),
      q = React.useCallback((e) => {
        e.preventDefault();
        e.stopPropagation();
        z((e) => !e);
      }, []),
      W = React.useCallback(() => {
        z(false);
      }, []),
      { contextLengthImage } = ContextUsageCalculator({
        messages,
        modelInfo,
        selectedMultimodelIDs,
      }),
      G = !persisted && 0 === messages.length && !currentFolder,
      K = isChatFeatureEnabled("actionButtons", chatFeatures),
      V = isChatFeatureEnabled("showChatInfo", chatFeatures),
      Y = conversationStartActions.filter((e) =>
        "chat-info" === e.id
          ? V
          : "select-mode" === e.id
            ? null != onToggleSelectMode
            : !!K &&
              !!isChatFeatureEnabled(`actionButtons.${e.id}`, chatFeatures),
      ),
      J = (e, t) => {
        if ("share" === e) {
          trackVercelEvent("action-buttons", {
            type: "share",
          });
          return onShareChat();
        }
        if ("reset-chat" === e) {
          trackVercelEvent("action-buttons", {
            type: "reset-chat",
          });
          return onResetChat();
        }
        if ("clear-context" === e) {
          trackVercelEvent("action-buttons", {
            type: "clear-context",
          });
          return onClearContext();
        }
        if ("minimap" === e) {
          trackVercelEvent("action-buttons", {
            type: "minimap",
          });
          return q(t);
        }
        if ("chat-info" === e) {
          trackVercelEvent("action-buttons", {
            type: "chat-info",
          });
          onToggleChatInfo();
          return;
        }
        if ("select-mode" === e)
          return (trackVercelEvent("action-buttons", {
            type: "select-mode",
          }),
          onToggleSelectMode)
            ? onToggleSelectMode()
            : void 0;
      };
    useKeyboardShortcut(
      `mod+alt+${F.resetChat}`,
      () => {
        J("reset-chat");
      },
      {
        enabled: !!F.resetChat,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${F.share}`,
      () => {
        J("share");
      },
      {
        enabled: !!F.share,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${F.clearContext}`,
      () => {
        J("clear-context");
      },
      {
        enabled: !!F.clearContext,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    let Z = {
      "reset-chat": "resetChat",
      share: "share",
      "clear-context": "clearContext",
    };
    return (
      <div
        data-element-id="chat-space-beginning-part"
        className="min-h-[54px] flex items-center justify-center w-full p-2 border-bottom-2 border-gray-200 flex-col min-w-0 backdrop-blur-md"
      >
        <div
          data-element-id="current-chat-title"
          className={joinClassNames(
            "ms-auto font-semibold w-full ps-[52px] text-black dark:text-white flex items-center justify-end gap-x-2",
            showBuyButton && hasSaleBuyButton ? "pe-40 sm:pe-52" : "",
            showBuyButton && !hasSaleBuyButton ? "pe-32 sm:pe-48" : "",
          )}
        >
          <div className="flex items-center justify-center gap-2 @[400px]:gap-2">
            {showTemporaryChatToggle && (G || isTemporaryChat) ? (
              <button
                data-element-id="chat-header-temporary-chat-button"
                data-tooltip-id="global"
                data-tooltip-content={
                  G
                    ? CoreI18n._({
                        id: "UmV2MO",
                        values: {
                          0: renderShortcut("toggleTempChat"),
                        },
                      })
                    : null
                }
                disabled={!G}
                className={joinClassNames(
                  "gap-2 text-sm relative inline-flex items-center justify-center rounded-lg h-9 transition-all group font-semibold disabled:cursor-default focus-visible:outline-offset-2 focus-visible:outline-slate-500",
                  G
                    ? "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                    : "",
                  isTemporaryChat
                    ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
                    : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
                )}
                onClick={() => {
                  G && setIsTemporaryChat(!isTemporaryChat);
                }}
              >
                {isTemporaryChat ? (
                  <ChatVerifiedIcon className="w-[18px] h-[18px] shrink-0" />
                ) : (
                  <FillSecondaryfillView2 className="w-[18px] h-[18px] shrink-0" />
                )}
                {isTemporaryChat ? (
                  <span className="hidden sm:inline-block">
                    <Trans id="P_2ChW" />
                  </span>
                ) : null}
              </button>
            ) : null}
            {pinnedMessages.length > 0 && (
              <button
                data-element-id="chat-header-pinned-messages-button"
                data-tooltip-id="global"
                data-tooltip-content={CoreI18n._({
                  id: "6dGmJN",
                })}
                onClick={onOpenPinnedMessages}
                className="relative inline-flex items-center justify-center rounded-lg h-9 transition-all group font-semibold text-xs w-9 aspect-square dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white"
              >
                <PinIcon className="w-[18px] h-[18px] shrink-0" />
                <span className="font-normal text-xs bg-slate-500 text-white rounded-full w-4 h-4 -bottom-0.5 -end-0.5 absolute">
                  {pinnedMessages.length}
                </span>
              </button>
            )}
            {Y.length > 0 && messages?.length > 0 ? (
              <ReactJsxRuntime.Fragment>
                {Y.filter((e) => !hiddenButtons.includes(e.id)).map((e) =>
                  "chat-info" === e.id ? (
                    <button
                      data-element-id="chat-info-button"
                      data-element-key={e.id}
                      onClick={(t) => J(e.id, t)}
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "B8fJxx",
                      })}
                      aria-label={CoreI18n._({
                        id: "B8fJxx",
                      })}
                      aria-pressed={isChatInfoOpen}
                      className="aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10 gap-2 h-9 w-auto px-2 rounded-lg text-slate-900 dark:text-white inline-flex items-center justify-center shrink-0 relative dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                      key={e.id}
                    >
                      {showCostEstimation &&
                      showEstimatedCost &&
                      estimatedCost?.totalCostUSD > 0 ? (
                        <span className="text-slate-500 dark:text-slate-400 text-xs font-normal">{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>
                      ) : null}
                      {showContextLengthIndicator ? (
                        <span
                          style={{
                            backgroundImage: contextLengthImage,
                          }}
                          className="bg-slate-400 dark:bg-slate-500 relative inline-flex items-center justify-center rounded-full w-5 h-5 transition-all group font-semibold text-xs aspect-square"
                        >
                          <span className="w-3.5 h-3.5 rounded-full bg-white dark:bg-slate-900 flex items-center justify-center">
                            <InfoIcon className="w-3 h-3" />
                          </span>
                        </span>
                      ) : (
                        <CommentAlertIcon className="w-[18px] h-[18px] shrink-0" />
                      )}
                    </button>
                  ) : (
                    <button
                      ref={"minimap" === e.id ? B : null}
                      onClick={(t) => J(e.id, t)}
                      data-element-key={e.id}
                      data-element-id={e.dataElementID || e.id}
                      className="w-9 justify-center dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white inline-flex items-center rounded-lg h-9 transition-all group font-semibold text-xs"
                      data-tooltip-id="global"
                      data-tooltip-content={
                        i18n._(messageActionLabels[e.label]) +
                        (F[Z[e.id]] ? ` (${renderShortcut(Z[e.id])})` : "")
                      }
                      key={e.id}
                    >
                      <e.icon className="w-[18px] h-[18px]" />
                    </button>
                  ),
                )}
                <Menu>
                  {({ open, close }) => (
                    <div>
                      <MenuButton
                        data-element-id="chat-header-more-button"
                        className={joinClassNames(
                          open
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25",
                          "dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 gap-x-1.5 inline-flex items-center justify-center w-9 aspect-square rounded-lg transition-colors",
                        )}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "JcD7qf",
                        })}
                      >
                        <ChevronDownIcon className="w-[18px] h-[18px] shrink-0" />
                      </MenuButton>
                      <Transition
                        as={React.Fragment}
                        enter="transition ease-out duration-100"
                        enterFrom="transform opacity-0 scale-95"
                        enterTo="transform opacity-100 scale-100"
                        leave="transition ease-in duration-75"
                        leaveFrom="transform opacity-100 scale-100"
                        leaveTo="transform opacity-0 scale-95"
                      >
                        <MenuItems
                          data-element-id="chat-header-more-menu"
                          anchor="bottom end"
                          className="flex flex-col justify-center w-64 mt-2 z-50 mx-0 p-2 ring-1 ring-slate-200 dark:ring-white/[15%] [--anchor-gap:1px] dark:bg-[--main-dark-popup-color] absolute top-full rounded-xl bg-white shadow-lg focus:outline-none"
                        >
                          {Y.map((e) => (
                            <MenuItem key={e.id}>
                              <div
                                onClick={(s) => {
                                  J(e.id, s);
                                  "minimap" === e.id && close();
                                }}
                                data-element-key={e.id}
                                data-element-id={e.dataElementID || e.id}
                                className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full justify-between text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-1 flex items-center gap-x-1"
                              >
                                <div className="flex items-center justify-center gap-x-2 truncate">
                                  <e.icon className="w-[18px] h-[18px] shrink-0" />
                                  <span className="text-start flex-1 text-sm font-normal antialiased">
                                    {i18n._(messageActionLabels[e.label])}
                                  </span>
                                  {F[Z[e.id]] ? (
                                    <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                                      <PlatformShortcut>
                                        {"⌘⌥" + F[Z[e.id]]}
                                      </PlatformShortcut>
                                    </span>
                                  ) : null}
                                </div>
                                <div className="flex items-center gap-x-1">
                                  {e.note ? (
                                    <InfoCircleIcon
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._(e.note)}
                                      className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
                                    />
                                  ) : null}
                                  <button
                                    data-element-id="chat-header-hide-action-button"
                                    data-element-key={e.id}
                                    onClick={(t) => {
                                      t.stopPropagation();
                                      setHiddenButtons((t) =>
                                        t.includes(e.id)
                                          ? t.filter((t) => t !== e.id)
                                          : [...t, e.id],
                                      );
                                    }}
                                    className="transition-colors dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 hover:bg-slate-900/20 active:bg-slate-900/25 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 text-slate-900 dark:text-white p-2 rounded-lg inline-flex justify-center items-center"
                                    aria-label={
                                      hiddenButtons.includes(e.id)
                                        ? CoreI18n._({
                                            id: "YjjeDr",
                                          })
                                        : CoreI18n._({
                                            id: "t0_3n1",
                                          })
                                    }
                                  >
                                    {hiddenButtons.includes(e.id) ? (
                                      <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                                    ) : (
                                      <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                                    )}
                                  </button>
                                </div>
                              </div>
                            </MenuItem>
                          ))}
                        </MenuItems>
                      </Transition>
                    </div>
                  )}
                </Menu>
              </ReactJsxRuntime.Fragment>
            ) : null}
            {I.serverHostConfig?.allowAnonymousUse &&
            I.serverHostConfig?.publicModeAllowLogin ? (
              <HostConfigSmallView
                small={true}
                hostConfig={I.serverHostConfig}
              />
            ) : null}
          </div>
        </div>
        {R ? (
          <ChatMinimap
            onRegenerateTitleClicked={onRegenerateTitleClicked}
            onClose={W}
            buttonRef={B}
            chatTitle={chatTitle}
            messages={messages}
            onMessageSelected={onMessageSelected}
            userProfilePicURL={userProfilePicURL}
          />
        ) : null}
      </div>
    );
  });
}
