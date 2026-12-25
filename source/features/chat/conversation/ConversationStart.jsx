import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { memo, useCallback, useRef, useState } from "react";
import { EMPTY_PINNED_MESSAGES } from "./EMPTY_PINNED_MESSAGES.js";
import { emptyEstimatedCost } from "../generation/emptyEstimatedCost.js";
import { ChatVerifiedIcon } from "../../../shared/icons/ChatVerifiedIcon.jsx";
import { DashedChatIcon } from "../../../shared/icons/DashedChatIcon.jsx";
import { PinIcon } from "../../../shared/icons/PinIcon.jsx";
import { InfoIcon } from "../../../shared/icons/InfoIcon.jsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.jsx";
import { messageActionLabels } from "./messageActionLabels.js";
import { PlatformShortcut } from "../PlatformShortcut.js";
import { useShortcutRenderer } from "../useShortcutRenderer.js";
import { useHiddenButtons } from "../../settings/appearancePreferences.js";
import { useKeyboardShortcuts } from "../../settings/appPreferences.js";
import { useShowEstimatedCost, useShowContextLengthIndicator } from "../chatPreferences.js";
import { messageActions } from "../chatActions.jsx";
import { CHAT_TOOLBAR_ACTIONS } from "../composer/CHAT_TOOLBAR_ACTIONS.js";
import { trackVercelEvent } from "../../account/accountHelpers.js";
import { ContextUsageCalculator } from "../generation/ContextUsageCalculator.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { keyboardShortcuts } from "../../settings/settingsDefaults.js";
import { isChatFeatureEnabled } from "../chatFeatures.js";
import { defaultUnpinnedActions } from "../../../shared/constants/defaultUnpinnedActions.js";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Menu, MenuItem } from "@headlessui/react";
import { useKeyboardShortcut } from "../useKeyboardShortcut.js";
import { HostedUserMenu } from "../../authentication/HostedUserMenu.jsx";
import { ChatMinimap } from "./ChatMinimap.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Button } from "../../../shared/ui/Button.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { ChatHeaderMenuPanel } from "../ui/ChatHeaderMenuPanel.jsx";
import { HoverInfoIcon } from "../ui/HoverInfoIcon.jsx";
import { PinActionButton } from "../ui/PinActionButton.jsx";
import { PinnedIcon } from "../ui/PinnedIcon.jsx";
import { PinnedMessageButton } from "../ui/PinnedMessageButton.jsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.jsx";
import {
  ChatHeaderMoreButton,
  ChatHeaderTemporaryChatButton,
  ChatSpaceBeginningPartColumn,
  CurrentChatTitle,
  HeaderActionLabel,
  HeaderCountBadge,
  HeaderInfoBadge,
  HeaderActionItem,
  PinnedMessageCount,
} from "./ConversationStartElements.jsx";

const conversationStartActions = messageActions
  .filter((messageAction) => CHAT_TOOLBAR_ACTIONS.includes(messageAction.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });

export const ConversationStart = memo(function ConversationStart({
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
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const [showEstimatedCost] = useShowEstimatedCost(false);
  const [showContextLengthIndicator] = useShowContextLengthIndicator(true);
  const { renderShortcut } = useShortcutRenderer();
  const { i18n } = useLingui();
  const [showChatMinimap, setShowChatMinimap] = useState(false);
  const options = {
    ...keyboardShortcuts,
    ...savedShortcuts,
  };
  const buttonRef = useRef(null);
  const toggleChatMinimap = useCallback((event) => {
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
  const areActionButtonsEnabled = isChatFeatureEnabled("actionButtons", chatFeatures);
  const isChatInfoEnabled = isChatFeatureEnabled("showChatInfo", chatFeatures);
  const matchingConversationStartActions = conversationStartActions.filter(
    (conversationStartAction) =>
      conversationStartAction.id === "chat-info"
        ? isChatInfoEnabled
        : conversationStartAction.id === "select-mode"
          ? onToggleSelectMode != null
          : !!areActionButtonsEnabled &&
            !!isChatFeatureEnabled(`actionButtons.${conversationStartAction.id}`, chatFeatures),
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
      return toggleChatMinimap(event);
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
    <ChatSpaceBeginningPartColumn data-element-id="chat-space-beginning-part">
      <CurrentChatTitle
        data-element-id="current-chat-title"
        className={joinClassNames(
          "ps-[52px]",
          showBuyButton && hasSaleBuyButton ? "pe-40 sm:pe-52" : "",
          showBuyButton && !hasSaleBuyButton ? "pe-32 sm:pe-48" : "",
        )}
      >
        <CenteredRow gap="2" gapAt400="2">
          {showTemporaryChatToggle && (isMissing || isTemporaryChat) ? (
            <ChatHeaderTemporaryChatButton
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
            </ChatHeaderTemporaryChatButton>
          ) : null}
          {pinnedMessages.length > 0 && (
            <PinnedMessageButton
              data-element-id="chat-header-pinned-messages-button"
              data-tooltip-id="global"
              data-tooltip-content={CoreI18n._({
                id: "6dGmJN" /* Pin messages */,
              })}
              onClick={onOpenPinnedMessages}
              position="relative"
              squareAspect
            >
              <PinIcon className="w-[18px] h-[18px] shrink-0" />
              <PinnedMessageCount>{pinnedMessages.length}</PinnedMessageCount>
            </PinnedMessageButton>
          )}
          {matchingConversationStartActions.length > 0 && messages?.length > 0 ? (
            <>
              {matchingConversationStartActions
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
                        <HeaderCountBadge
                          style={{
                            backgroundImage: contextLengthImage,
                          }}
                        >
                          <HeaderInfoBadge>
                            <InfoIcon className="w-3 h-3" />
                          </HeaderInfoBadge>
                        </HeaderCountBadge>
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
                    <ChatHeaderMoreButton
                      data-element-id="chat-header-more-button"
                      variant={open ? "highlighted" : "toolbar"}
                      data-tooltip-id="global"
                      data-tooltip-content={CoreI18n._({
                        id: "JcD7qf" /* More actions */,
                      })}
                    >
                      <ChevronDownIcon className="w-[18px] h-[18px] shrink-0" />
                    </ChatHeaderMoreButton>
                    <PopTransition>
                      <ChatHeaderMenuPanel
                        data-element-id="chat-header-more-menu"
                        anchor="bottom end"
                        offset="2"
                        width="64"
                      >
                        {matchingConversationStartActions.map((item) => (
                          <MenuItem key={item.id}>
                            <HeaderActionItem
                              onClick={(event) => {
                                runAction(item.id, event);
                                if (item.id === "minimap") {
                                  close();
                                }
                              }}
                              data-element-key={item.id}
                              data-element-id={item.dataElementID || item.id}
                            >
                              <CenteredRow gapX="2" truncate>
                                <item.icon className="w-[18px] h-[18px] shrink-0" />
                                <HeaderActionLabel>
                                  {i18n._(messageActionLabels[item.label])}
                                </HeaderActionLabel>
                                {options[shortcutNames[item.id]] ? (
                                  <Text weight="normal" tone="soft" scale="xs">
                                    <PlatformShortcut>
                                      {"⌘⌥" + options[shortcutNames[item.id]]}
                                    </PlatformShortcut>
                                  </Text>
                                ) : null}
                              </CenteredRow>
                              <Row gapX="1">
                                {item.note ? (
                                  <HoverInfoIcon
                                    data-tooltip-id="global"
                                    data-tooltip-content={i18n._(item.note)}
                                  />
                                ) : null}
                                <PinActionButton
                                  data-element-id="chat-header-hide-action-button"
                                  data-element-key={item.id}
                                  onClick={(event) => {
                                    event.stopPropagation();
                                    setHiddenButtons((previousHiddenButtons) =>
                                      previousHiddenButtons.includes(item.id)
                                        ? previousHiddenButtons.filter(
                                            (previousHiddenButton) =>
                                              previousHiddenButton !== item.id,
                                          )
                                        : [...previousHiddenButtons, item.id],
                                    );
                                  }}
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
                                    <UnpinnedIcon />
                                  ) : (
                                    <PinnedIcon />
                                  )}
                                </PinActionButton>
                              </Row>
                            </HeaderActionItem>
                          </MenuItem>
                        ))}
                      </ChatHeaderMenuPanel>
                    </PopTransition>
                  </div>
                )}
              </Menu>
            </>
          ) : null}
          {chatRuntimeContext.serverHostConfig?.allowAnonymousUse &&
          chatRuntimeContext.serverHostConfig?.publicModeAllowLogin ? (
            <HostedUserMenu small={true} hostConfig={chatRuntimeContext.serverHostConfig} />
          ) : null}
        </CenteredRow>
      </CurrentChatTitle>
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
    </ChatSpaceBeginningPartColumn>
  );
});
