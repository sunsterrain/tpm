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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      chatRuntimeContext = useChatRuntimeContext(),
      { chatFeatures } = chatRuntimeContext.serverHostConfig || {},
      [showEstimatedCost] = useShowEstimatedCost(false),
      [showContextLengthIndicator] = useShowContextLengthIndicator(true),
      { renderShortcut } = useShortcutRenderer(),
      { i18n } = useLingui(),
      [flag, setFlag] = React.useState(false),
      options = {
        ...keyboardShortcuts,
        ...keyboardShortcuts2,
      },
      ref = React.useRef(null),
      callback = React.useCallback((event) => {
        event.preventDefault();
        event.stopPropagation();
        setFlag((previousFlag) => !previousFlag);
      }, []),
      handleClose = React.useCallback(() => {
        setFlag(false);
      }, []),
      { contextLengthImage } = ContextUsageCalculator({
        messages,
        modelInfo,
        selectedMultimodelIDs,
      }),
      isMissing = !persisted && messages.length === 0 && !currentFolder,
      isChatFeatureEnabledResult = isChatFeatureEnabled(
        "actionButtons",
        chatFeatures,
      ),
      isChatFeatureEnabledResult2 = isChatFeatureEnabled(
        "showChatInfo",
        chatFeatures,
      ),
      filtered = conversationStartActions.filter((conversationStartAction) =>
        conversationStartAction.id === "chat-info"
          ? isChatFeatureEnabledResult2
          : conversationStartAction.id === "select-mode"
            ? onToggleSelectMode != null
            : !!isChatFeatureEnabledResult &&
              !!isChatFeatureEnabled(
                `actionButtons.${conversationStartAction.id}`,
                chatFeatures,
              ),
      ),
      callback2 = (value, value2) => {
        if (value === "share") {
          trackVercelEvent("action-buttons", {
            type: "share",
          });
          return onShareChat();
        }
        if (value === "reset-chat") {
          trackVercelEvent("action-buttons", {
            type: "reset-chat",
          });
          return onResetChat();
        }
        if (value === "clear-context") {
          trackVercelEvent("action-buttons", {
            type: "clear-context",
          });
          return onClearContext();
        }
        if (value === "minimap") {
          trackVercelEvent("action-buttons", {
            type: "minimap",
          });
          return callback(value2);
        }
        if (value === "chat-info") {
          trackVercelEvent("action-buttons", {
            type: "chat-info",
          });
          onToggleChatInfo();
          return;
        }
        if (value === "select-mode")
          return (trackVercelEvent("action-buttons", {
            type: "select-mode",
          }),
          onToggleSelectMode)
            ? onToggleSelectMode()
            : undefined;
      };
    useKeyboardShortcut(
      `mod+alt+${options.resetChat}`,
      () => {
        callback2("reset-chat");
      },
      {
        enabled: !!options.resetChat,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${options.share}`,
      () => {
        callback2("share");
      },
      {
        enabled: !!options.share,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    useKeyboardShortcut(
      `mod+alt+${options.clearContext}`,
      () => {
        callback2("clear-context");
      },
      {
        enabled: !!options.clearContext,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    let options2 = {
      "reset-chat": "resetChat",
      share: "share",
      "clear-context": "clearContext",
    };
    return (
      <Stack
        data-element-id="chat-space-beginning-part"
        layout="column"
        align="center"
        justify="center"
        fullWidth
        minZero
        padding="2"
        className="min-h-[54px] border-bottom-2 border-gray-200 backdrop-blur-md"
      >
        <Stack
          data-element-id="current-chat-title"
          layout="row"
          align="center"
          justify="end"
          fullWidth
          weight="semibold"
          gapX="2"
          className={joinClassNames(
            "ms-auto ps-[52px] text-black dark:text-white",
            showBuyButton && hasSaleBuyButton ? "pe-40 sm:pe-52" : "",
            showBuyButton && !hasSaleBuyButton ? "pe-32 sm:pe-48" : "",
          )}
        >
          <Stack
            layout="row"
            align="center"
            justify="center"
            gap="2"
            gapAt400="2"
          >
            {showTemporaryChatToggle && (isMissing || isTemporaryChat) ? (
              <Button
                data-element-id="chat-header-temporary-chat-button"
                data-tooltip-id="global"
                data-tooltip-content={
                  isMissing
                    ? CoreI18n._({
                        id: "UmV2MO",
                        values: {
                          0: renderShortcut("toggleTempChat"),
                        },
                      })
                    : null
                }
                disabled={!isMissing}
                slateOutline
                rounded="lg"
                weight="semibold"
                layout="inlineCenter"
                gap="2"
                transition="all"
                scale="sm"
                position="relative"
                outlineOffset
                disabledCursor
                className={joinClassNames(
                  "h-9 group",
                  isMissing
                    ? "hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25"
                    : "",
                  isTemporaryChat
                    ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
                    : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white",
                )}
                onClick={() => {
                  isMissing && setIsTemporaryChat(!isTemporaryChat);
                }}
              >
                {isTemporaryChat ? (
                  <ChatVerifiedIcon className="w-[18px] h-[18px] shrink-0" />
                ) : (
                  <FillSecondaryfillView2 className="w-[18px] h-[18px] shrink-0" />
                )}
                {isTemporaryChat ? (
                  <Text hidden className="sm:inline-block">
                    <Trans id="P_2ChW" />
                  </Text>
                ) : null}
              </Button>
            ) : null}
            {pinnedMessages.length > 0 && (
              <Button
                data-element-id="chat-header-pinned-messages-button"
                data-tooltip-id="global"
                data-tooltip-content={CoreI18n._({
                  id: "6dGmJN",
                })}
                onClick={onOpenPinnedMessages}
                variant="menu"
                mutedWhenDisabled
                slateOutline
                rounded="lg"
                weight="semibold"
                layout="inlineCenter"
                transition="all"
                scale="xs"
                box="9"
                position="relative"
                outlineOffset
                className="group aspect-square"
              >
                <PinIcon className="w-[18px] h-[18px] shrink-0" />
                <span className="font-normal text-xs bg-slate-500 text-white rounded-full w-4 h-4 -bottom-0.5 -end-0.5 absolute">
                  {pinnedMessages.length}
                </span>
              </Button>
            )}
            {filtered.length > 0 && messages?.length > 0 ? (
              <ReactJsxRuntime.Fragment>
                {filtered
                  .filter((item) => !hiddenButtons.includes(item.id))
                  .map((item) =>
                    item.id === "chat-info" ? (
                      <Button
                        data-element-id="chat-info-button"
                        data-element-key={item.id}
                        onClick={(event) => callback2(item.id, event)}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "B8fJxx",
                        })}
                        aria-label={CoreI18n._({
                          id: "B8fJxx",
                        })}
                        aria-pressed={isChatInfoOpen}
                        variant="menu"
                        mutedWhenDisabled
                        slateOutline
                        rounded="lg"
                        layout="inlineCenter"
                        gap="2"
                        padding="chip"
                        noShrink
                        position="relative"
                        outlineOffset
                        className="aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10 h-9 w-auto"
                        key={item.id}
                      >
                        {showCostEstimation &&
                        showEstimatedCost &&
                        estimatedCost?.totalCostUSD > 0 ? (
                          <Text
                            tone="soft"
                            scale="xs"
                            className="font-normal"
                          >{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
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
                      </Button>
                    ) : (
                      <Button
                        ref={item.id === "minimap" ? ref : null}
                        onClick={(event) => callback2(item.id, event)}
                        data-element-key={item.id}
                        data-element-id={item.dataElementID || item.id}
                        variant="menu"
                        mutedWhenDisabled
                        slateOutline
                        rounded="lg"
                        weight="semibold"
                        layout="inlineCenter"
                        transition="all"
                        scale="xs"
                        box="9"
                        outlineOffset
                        className="group"
                        data-tooltip-id="global"
                        data-tooltip-content={
                          i18n._(messageActionLabels[item.label]) +
                          (options[options2[item.id]]
                            ? ` (${renderShortcut(options2[item.id])})`
                            : "")
                        }
                        key={item.id}
                      >
                        <item.icon className="w-[18px] h-[18px]" />
                      </Button>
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
                          {filtered.map((item) => (
                            <MenuItem key={item.id}>
                              <div
                                onClick={(event) => {
                                  callback2(item.id, event);
                                  item.id === "minimap" && close();
                                }}
                                data-element-key={item.id}
                                data-element-id={item.dataElementID || item.id}
                                className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full justify-between text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-1 flex items-center gap-x-1"
                              >
                                <Stack
                                  layout="row"
                                  align="center"
                                  justify="center"
                                  gapX="2"
                                  truncate
                                >
                                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                                  <Text
                                    layout="start"
                                    grow
                                    scale="sm"
                                    className="font-normal"
                                    antialiased
                                  >
                                    {i18n._(messageActionLabels[item.label])}
                                  </Text>
                                  {options[options2[item.id]] ? (
                                    <Text
                                      className="font-normal"
                                      tone="soft"
                                      scale="xs"
                                    >
                                      <PlatformShortcut>
                                        {"⌘⌥" + options[options2[item.id]]}
                                      </PlatformShortcut>
                                    </Text>
                                  ) : null}
                                </Stack>
                                <Stack layout="row" align="center" gapX="1">
                                  {item.note ? (
                                    <InfoCircleIcon
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._(item.note)}
                                      className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
                                    />
                                  ) : null}
                                  <Button
                                    data-element-id="chat-header-hide-action-button"
                                    data-element-key={item.id}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      setHiddenButtons(
                                        (previousHiddenButtons) =>
                                          previousHiddenButtons.includes(
                                            item.id,
                                          )
                                            ? previousHiddenButtons.filter(
                                                (previousHiddenButton) =>
                                                  previousHiddenButton !==
                                                  item.id,
                                              )
                                            : [
                                                ...previousHiddenButtons,
                                                item.id,
                                              ],
                                      );
                                    }}
                                    variant="menu"
                                    mutedWhenDisabled
                                    slateOutline
                                    rounded="lg"
                                    layout="inlineCenter"
                                    transition="colors"
                                    padding="iconMd"
                                    outlineOffset
                                    aria-label={
                                      hiddenButtons.includes(item.id)
                                        ? CoreI18n._({
                                            id: "YjjeDr",
                                          })
                                        : CoreI18n._({
                                            id: "t0_3n1",
                                          })
                                    }
                                  >
                                    {hiddenButtons.includes(item.id) ? (
                                      <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                                    ) : (
                                      <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                                    )}
                                  </Button>
                                </Stack>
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
            {chatRuntimeContext.serverHostConfig?.allowAnonymousUse &&
            chatRuntimeContext.serverHostConfig?.publicModeAllowLogin ? (
              <HostConfigSmallView
                small={true}
                hostConfig={chatRuntimeContext.serverHostConfig}
              />
            ) : null}
          </Stack>
        </Stack>
        {flag ? (
          <ChatMinimap
            onRegenerateTitleClicked={onRegenerateTitleClicked}
            onClose={handleClose}
            buttonRef={ref}
            chatTitle={chatTitle}
            messages={messages}
            onMessageSelected={onMessageSelected}
            userProfilePicURL={userProfilePicURL}
          />
        ) : null}
      </Stack>
    );
  });
}
