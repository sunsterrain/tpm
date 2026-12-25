import { PinFilledIcon } from "../icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../icons/PinOutlineIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { Fragment, memo, useCallback, useRef, useState } from "react";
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
  DashedChatIcon,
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
import { HostedUserMenu } from "./HostedUserMenu.jsx";
import { ChatMinimap } from "./ChatMinimap.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { IconButton } from "../components/ui/IconButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function createConversationStart() {
  return memo(function ({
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
    const [keyboardShortcuts2] = useKeyboardShortcuts2(keyboardShortcuts);
    const [hiddenButtons, setHiddenButtons] = useHiddenButtons(
      defaultUnpinnedActions,
    );
    const chatRuntimeContext = useChatRuntimeContext();
    const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
    const [showEstimatedCost] = useShowEstimatedCost(false);
    const [showContextLengthIndicator] = useShowContextLengthIndicator(true);
    const { renderShortcut } = useShortcutRenderer();
    const { i18n } = useLingui();
    const [showChatMinimap, setShowChatMinimap] = useState(false);
    const options = {
      ...keyboardShortcuts,
      ...keyboardShortcuts2,
    };
    const buttonRef = useRef(null);
    const updateFlag = useCallback((event) => {
      event.preventDefault();
      event.stopPropagation();
      setShowChatMinimap((previousFlag) => !previousFlag);
    }, []);
    const handleClose = useCallback(() => {
      setShowChatMinimap(false);
    }, []);
    const { contextLengthImage } = ContextUsageCalculator({
      messages,
      modelInfo,
      selectedMultimodelIDs,
    });
    const isMissing = !persisted && messages.length === 0 && !currentFolder;
    const isChatFeatureEnabledResult = isChatFeatureEnabled(
      "actionButtons",
      chatFeatures,
    );
    const isChatFeatureEnabledResult2 = isChatFeatureEnabled(
      "showChatInfo",
      chatFeatures,
    );
    const filtered = conversationStartActions.filter(
      (conversationStartAction) =>
        conversationStartAction.id === "chat-info"
          ? isChatFeatureEnabledResult2
          : conversationStartAction.id === "select-mode"
            ? onToggleSelectMode != null
            : !!isChatFeatureEnabledResult &&
              !!isChatFeatureEnabled(
                `actionButtons.${conversationStartAction.id}`,
                chatFeatures,
              ),
    );
    const runAction = (id, event) => {
      if (id === "share") {
        trackVercelEvent("action-buttons", {
          type: "share",
        });
        return onShareChat();
      }
      if (id === "reset-chat") {
        trackVercelEvent("action-buttons", {
          type: "reset-chat",
        });
        return onResetChat();
      }
      if (id === "clear-context") {
        trackVercelEvent("action-buttons", {
          type: "clear-context",
        });
        return onClearContext();
      }
      if (id === "minimap") {
        trackVercelEvent("action-buttons", {
          type: "minimap",
        });
        return updateFlag(event);
      }
      if (id === "chat-info") {
        trackVercelEvent("action-buttons", {
          type: "chat-info",
        });
        onToggleChatInfo();
        return;
      }
      if (id === "select-mode") {
        trackVercelEvent("action-buttons", {
          type: "select-mode",
        });
        return onToggleSelectMode ? onToggleSelectMode() : undefined;
      }
    };
    useKeyboardShortcut(
      `mod+alt+${options.resetChat}`,
      () => {
        runAction("reset-chat");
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
        runAction("share");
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
        runAction("clear-context");
      },
      {
        enabled: !!options.clearContext,
        enableOnFormTags: true,
        preventDefault: true,
      },
    );
    const shortcutNames = {
      "reset-chat": "resetChat",
      share: "share",
      "clear-context": "clearContext",
    };
    return (
      <Column
        data-element-id="chat-space-beginning-part"
        align="center"
        justify="center"
        fullWidth
        minZero
        padding="2"
        className="min-h-[54px] border-bottom-2 border-gray-200 backdrop-blur-md"
      >
        <Row
          data-element-id="current-chat-title"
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
          <CenteredRow gap="2" gapAt400="2">
            {showTemporaryChatToggle && (isMissing || isTemporaryChat) ? (
              <Button
                data-element-id="chat-header-temporary-chat-button"
                data-tooltip-id="global"
                data-tooltip-content={
                  isMissing
                    ? CoreI18n._({
                        id: "UmV2MO" /* Temporary chat ({0}) */,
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
                  if (isMissing) {
                    setIsTemporaryChat(!isTemporaryChat);
                  }
                }}
              >
                {isTemporaryChat ? (
                  <ChatVerifiedIcon className="w-[18px] h-[18px] shrink-0" />
                ) : (
                  <DashedChatIcon className="w-[18px] h-[18px] shrink-0" />
                )}
                {isTemporaryChat ? (
                  <Text hidden className="sm:inline-block">
                    <Trans id="P_2ChW" /* Temporary */ />
                  </Text>
                ) : null}
              </Button>
            ) : null}
            {pinnedMessages.length > 0 && (
              <Button
                data-element-id="chat-header-pinned-messages-button"
                data-tooltip-id="global"
                data-tooltip-content={CoreI18n._({
                  id: "6dGmJN" /* Pin messages */,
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
              <>
                {filtered
                  .filter((item) => !hiddenButtons.includes(item.id))
                  .map((item) =>
                    item.id === "chat-info" ? (
                      <Button
                        data-element-id="chat-info-button"
                        data-element-key={item.id}
                        onClick={(event) => runAction(item.id, event)}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "B8fJxx" /* About this chat */,
                        })}
                        aria-label={CoreI18n._({
                          id: "B8fJxx" /* About this chat */,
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
                        ref={item.id === "minimap" ? buttonRef : null}
                        onClick={(event) => runAction(item.id, event)}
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
                          (options[shortcutNames[item.id]]
                            ? ` (${renderShortcut(shortcutNames[item.id])})`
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
                          id: "JcD7qf" /* More actions */,
                        })}
                      >
                        <ChevronDownIcon className="w-[18px] h-[18px] shrink-0" />
                      </MenuButton>
                      <Transition
                        as={Fragment}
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
                                  runAction(item.id, event);
                                  if (item.id === "minimap") {
                                    close();
                                  }
                                }}
                                data-element-key={item.id}
                                data-element-id={item.dataElementID || item.id}
                                className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 w-full justify-between text-slate-900 dark:text-white cursor-pointer rounded-lg hover:bg-slate-900/20 active:bg-slate-900/25 dark:hover:bg-white/20 dark:active:bg-white/25 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500 px-2 py-1 flex items-center gap-x-1"
                              >
                                <CenteredRow gapX="2" truncate>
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
                                  {options[shortcutNames[item.id]] ? (
                                    <Text
                                      className="font-normal"
                                      tone="soft"
                                      scale="xs"
                                    >
                                      <PlatformShortcut>
                                        {"⌘⌥" + options[shortcutNames[item.id]]}
                                      </PlatformShortcut>
                                    </Text>
                                  ) : null}
                                </CenteredRow>
                                <Row gapX="1">
                                  {item.note ? (
                                    <InfoCircleIcon
                                      data-tooltip-id="global"
                                      data-tooltip-content={i18n._(item.note)}
                                      className="hidden sm:block w-[18px] h-[18px] text-neutral-400 hover:text-neutral-600 dark:hover:text-neutral-100"
                                    />
                                  ) : null}
                                  <IconButton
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
                                    outlineOffset
                                    aria-label={
                                      hiddenButtons.includes(item.id)
                                        ? CoreI18n._({
                                            id: "YjjeDr" /* Pin button */,
                                          })
                                        : CoreI18n._({
                                            id: "t0_3n1" /* Unpin button */,
                                          })
                                    }
                                  >
                                    {hiddenButtons.includes(item.id) ? (
                                      <PinOutlineIcon className="w-[18px] h-[18px] shrink-0" />
                                    ) : (
                                      <PinFilledIcon className="w-[18px] h-[18px] shrink-0" />
                                    )}
                                  </IconButton>
                                </Row>
                              </div>
                            </MenuItem>
                          ))}
                        </MenuItems>
                      </Transition>
                    </div>
                  )}
                </Menu>
              </>
            ) : null}
            {chatRuntimeContext.serverHostConfig?.allowAnonymousUse &&
            chatRuntimeContext.serverHostConfig?.publicModeAllowLogin ? (
              <HostedUserMenu
                small={true}
                hostConfig={chatRuntimeContext.serverHostConfig}
              />
            ) : null}
          </CenteredRow>
        </Row>
        {showChatMinimap ? (
          <ChatMinimap
            onRegenerateTitleClicked={onRegenerateTitleClicked}
            onClose={handleClose}
            buttonRef={buttonRef}
            chatTitle={chatTitle}
            messages={messages}
            onMessageSelected={onMessageSelected}
            userProfilePicURL={userProfilePicURL}
          />
        ) : null}
      </Column>
    );
  });
}
