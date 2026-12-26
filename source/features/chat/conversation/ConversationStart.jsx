import { tooltip } from "../../../shared/ui/tooltip.ts";
import { memo, useState } from "react";
import { EMPTY_PINNED_MESSAGES } from "./EMPTY_PINNED_MESSAGES.ts";
import { emptyEstimatedCost } from "../generation/emptyEstimatedCost.ts";
import { PinIcon } from "../../../shared/icons/PinIcon.jsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.jsx";
import { useShortcutRenderer } from "../useShortcutRenderer.ts";
import { useHiddenButtons } from "../../settings/appearancePreferences.ts";
import { useShowEstimatedCost, useShowContextLengthIndicator } from "../chatPreferences.ts";
import { messageActions } from "../chatActions.jsx";
import { CHAT_TOOLBAR_ACTIONS } from "../composer/CHAT_TOOLBAR_ACTIONS.ts";
import { ContextUsageCalculator } from "../generation/ContextUsageCalculator.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { defaultUnpinnedActions } from "../../../shared/constants/defaultUnpinnedActions.ts";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { HostedUserMenu } from "../../authentication/HostedUserMenu.jsx";
import { ChatMinimap } from "./ChatMinimap.jsx";
import { CenteredRow } from "../../../shared/ui/CenteredRow.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import { PinnedMessageButton } from "../ui/PinnedMessageButton.jsx";
import {
  ChatSpaceBeginningPartColumn,
  CurrentChatTitle,
  PinnedMessageCount,
} from "./ConversationStartElements.jsx";
import { TemporaryChatToggle } from "./TemporaryChatToggle.jsx";
import { ChatInfoButton } from "./ChatInfoButton.jsx";
import { PinnedHeaderAction } from "./PinnedHeaderAction.jsx";
import { MoreActionsMenu } from "./MoreActionsMenu.jsx";
import { useHeaderShortcuts } from "./useHeaderShortcuts.ts";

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
  const [hiddenButtons, setHiddenButtons] = useHiddenButtons(defaultUnpinnedActions);
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const [showEstimatedCost] = useShowEstimatedCost(false);
  const [showContextLengthIndicator] = useShowContextLengthIndicator(true);
  const { renderShortcut } = useShortcutRenderer();
  const { i18n } = useLingui();
  const [showChatMinimap, setShowChatMinimap] = useState(false);
  const { options, buttonRef, handleClose, runAction } = useHeaderShortcuts({
    setShowChatMinimap,
    onShareChat,
    onResetChat,
    onClearContext,
    onToggleChatInfo,
    onToggleSelectMode,
  });
  const { contextLengthImage } = ContextUsageCalculator({
    messages,
    modelInfo,
    selectedMultimodelIDs,
  });
  const canStartTemporaryChat = !persisted && messages.length === 0 && !currentFolder;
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
          {showTemporaryChatToggle && (canStartTemporaryChat || isTemporaryChat) ? (
            <TemporaryChatToggle
              canStartTemporaryChat={canStartTemporaryChat}
              renderShortcut={renderShortcut}
              isTemporaryChat={isTemporaryChat}
              setIsTemporaryChat={setIsTemporaryChat}
            />
          ) : null}
          {pinnedMessages.length > 0 && (
            <PinnedMessageButton
              data-element-id="chat-header-pinned-messages-button"
              {...tooltip(
                CoreI18n._({
                  id: "6dGmJN" /* Pin messages */,
                }),
              )}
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
                    <ChatInfoButton
                      key={item.id}
                      item={item}
                      runAction={runAction}
                      isChatInfoOpen={isChatInfoOpen}
                      showCostEstimation={showCostEstimation}
                      showEstimatedCost={showEstimatedCost}
                      estimatedCost={estimatedCost}
                      showContextLengthIndicator={showContextLengthIndicator}
                      contextLengthImage={contextLengthImage}
                    />
                  ) : (
                    <PinnedHeaderAction
                      key={item.id}
                      item={item}
                      buttonRef={buttonRef}
                      runAction={runAction}
                      i18n={i18n}
                      options={options}
                      shortcutNames={shortcutNames}
                      renderShortcut={renderShortcut}
                    />
                  ),
                )}
              <MoreActionsMenu
                matchingConversationStartActions={matchingConversationStartActions}
                runAction={runAction}
                i18n={i18n}
                options={options}
                shortcutNames={shortcutNames}
                setHiddenButtons={setHiddenButtons}
                hiddenButtons={hiddenButtons}
              />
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
