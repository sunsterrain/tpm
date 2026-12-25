import { PinFilledIcon } from "../icons/PinFilledIcon.jsx";
import { PinOutlineIcon } from "../icons/PinOutlineIcon.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { memo, useCallback, useRef, useState } from "react";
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
import { Menu, MenuItem } from "@headlessui/react";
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
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
import { PopTransition } from "../components/ui/PopTransition.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
        line="light"
        className="min-h-[54px] border-bottom-2 backdrop-blur-md"
      >
        <Row
          data-element-id="current-chat-title"
          justify="end"
          fullWidth
          weight="semibold"
          gapX="2"
          tone="black"
          ms="auto"
          className={joinClassNames(
            "ps-[52px]",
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
                group
                h="9"
                variant={isMissing ? "toolbar" : undefined}
                className={
                  isTemporaryChat
                    ? "px-2 text-slate-900 dark:text-white bg-slate-900/20 dark:bg-white/20"
                    : "w-9 aspect-square text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
                }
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
                group
                squareAspect
              >
                <PinIcon className="w-[18px] h-[18px] shrink-0" />
                <Text
                  box="4"
                  tone="white"
                  scale="xs"
                  weight="normal"
                  rounded="full"
                  position="absolute"
                  className="bg-slate-500 -bottom-0.5 -end-0.5"
                >
                  {pinnedMessages.length}
                </Text>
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
                        h="9"
                        w="auto"
                        className="aria-pressed:bg-slate-900/10 dark:aria-pressed:bg-white/10"
                        key={item.id}
                      >
                        {showCostEstimation &&
                        showEstimatedCost &&
                        estimatedCost?.totalCostUSD > 0 ? (
                          <Text
                            tone="soft"
                            scale="xs"
                            weight="normal"
                          >{`$${(estimatedCost?.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                        ) : null}
                        {showContextLengthIndicator ? (
                          <Text
                            style={{
                              backgroundImage: contextLengthImage,
                            }}
                            layout="inlineCenter"
                            box="5"
                            scale="xs"
                            weight="semibold"
                            rounded="full"
                            position="relative"
                            transition="all"
                            squareAspect
                            group
                            className="bg-slate-400 dark:bg-slate-500"
                          >
                            <Text
                              layout="row"
                              rounded="full"
                              fill="white"
                              justify="center"
                              className="w-3.5 h-3.5 dark:bg-slate-900"
                            >
                              <InfoIcon className="w-3 h-3" />
                            </Text>
                          </Text>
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
                        group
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
                      <MenuTrigger
                        data-element-id="chat-header-more-button"
                        layout="inlineCenter"
                        mutedWhenDisabled
                        slateOutline
                        rounded="lg"
                        transition="colors"
                        box="square"
                        outlineOffset
                        gapX="1.5"
                        w="9"
                        variant={open ? "highlighted" : "toolbar"}
                        data-tooltip-id="global"
                        data-tooltip-content={CoreI18n._({
                          id: "JcD7qf" /* More actions */,
                        })}
                      >
                        <ChevronDownIcon className="w-[18px] h-[18px] shrink-0" />
                      </MenuTrigger>
                      <PopTransition>
                        <MenuPanel
                          data-element-id="chat-header-more-menu"
                          anchor="bottom end"
                          surface="popup"
                          layout="columnCenter"
                          placement="below"
                          rounded="xl"
                          padding="2"
                          anchorGap="1"
                          offset="2"
                          layer="50"
                          width="64"
                          flushSides
                        >
                          {filtered.map((item) => (
                            <MenuItem key={item.id}>
                              <Stack
                                onClick={(event) => {
                                  runAction(item.id, event);
                                  if (item.id === "minimap") {
                                    close();
                                  }
                                }}
                                data-element-key={item.id}
                                data-element-id={item.dataElementID || item.id}
                                hoverFill="glassPressed"
                                tone="strong"
                                layout="row"
                                align="center"
                                justify="between"
                                fullWidth
                                rounded="lg"
                                gapX="1"
                                px="2"
                                py="1"
                                cursor="pointer"
                                className="data-[focus]:bg-slate-900/20 dark:data-[focus]:bg-white/20 dark:disabled:text-neutral-500 disabled:text-neutral-400 focus-visible:outline-offset-2 focus-visible:outline-slate-500"
                              >
                                <CenteredRow gapX="2" truncate>
                                  <item.icon className="w-[18px] h-[18px] shrink-0" />
                                  <Text
                                    layout="start"
                                    grow
                                    scale="sm"
                                    weight="normal"
                                    antialiased
                                  >
                                    {i18n._(messageActionLabels[item.label])}
                                  </Text>
                                  {options[shortcutNames[item.id]] ? (
                                    <Text
                                      weight="normal"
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
                              </Stack>
                            </MenuItem>
                          ))}
                        </MenuPanel>
                      </PopTransition>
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
