import { type ComponentProps, memo, useState } from "react";

import type { Folder, Message, Model } from "../../../shared/types";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { EMPTY_PINNED_MESSAGES } from "./EMPTY_PINNED_MESSAGES.ts";
import { emptyEstimatedCost } from "../generation/emptyEstimatedCost.ts";
import { PinIcon } from "../../../shared/icons/PinIcon.tsx";
import { CommentAlertIcon } from "../../../shared/icons/CommentAlertIcon.tsx";
import { useShortcutRenderer } from "../useShortcutRenderer.ts";
import { useHiddenButtons } from "../../settings/appearancePreferences.ts";
import { useShowEstimatedCost, useShowContextLengthIndicator } from "../chatPreferences.ts";
import { messageActions } from "../chatActions.tsx";
import { CHAT_TOOLBAR_ACTIONS } from "../composer/CHAT_TOOLBAR_ACTIONS.ts";
import { ContextUsageCalculator } from "../generation/ContextUsageCalculator.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { isChatFeatureEnabled } from "../chatFeatures.ts";
import { defaultUnpinnedActions } from "../../../shared/constants/defaultUnpinnedActions.ts";
import { useLingui } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { HostedUserMenu } from "../../authentication/HostedUserMenu.tsx";
import { ChatMinimap } from "./ChatMinimap.tsx";

import { PinnedMessageButton } from "../ui/PinnedMessageButton.tsx";

import { TemporaryChatToggle } from "./TemporaryChatToggle.tsx";
import { ChatInfoButton } from "./ChatInfoButton.tsx";
import { PinnedHeaderAction } from "./PinnedHeaderAction.tsx";
import { MoreActionsMenu } from "./MoreActionsMenu.tsx";
import { useHeaderShortcuts } from "./useHeaderShortcuts.ts";

const conversationStartActions = messageActions
  .filter((messageAction) => CHAT_TOOLBAR_ACTIONS.includes(messageAction.id))
  .concat({
    id: "chat-info",
    label: "About this chat",
    icon: CommentAlertIcon,
    dataElementID: "chat-info-button",
  });

interface ConversationStartProps {
  modelInfo: Model & { isUsingFallbackModel?: boolean | undefined };
  showCostEstimation: boolean;
  messages: any;
  pinnedMessages?: Message[];
  onOpenPinnedMessages: () => void;
  showBuyButton?: boolean;
  hasSaleBuyButton?: boolean;
  estimatedCost?: any;
  onMessageSelected: (messageUUID: string) => void;
  chatTitle: any;
  userProfilePicURL: string;
  selectedMultimodelIDs: string[];
  onShareChat: () => void;
  onResetChat: () => void;
  onClearContext: () => void;
  isTemporaryChat: boolean;
  setIsTemporaryChat: (isTemporaryChat: boolean) => void;
  showTemporaryChatToggle: boolean;
  persisted: boolean;
  onRegenerateTitleClicked: () => any;
  currentFolder: Folder | null | undefined;
  selectMode?: boolean;
  onToggleSelectMode: any;
  isChatInfoOpen: boolean;
  onToggleChatInfo: () => void;
}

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
}: ConversationStartProps) {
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
        className={`ps-[52px] ${showBuyButton && hasSaleBuyButton ? "pe-40" : ""} ${showBuyButton && hasSaleBuyButton ? "sm:pe-52" : ""}`}
        leavesRoomForBuyButton={showBuyButton && !hasSaleBuyButton}
      >
        <div className="flex items-center justify-center gap-2 @[400px]:gap-2">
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
              {...tooltip(CoreI18n._("Pin messages"))}
              onClick={onOpenPinnedMessages}
              className="relative aspect-square"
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
        </div>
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

function ChatSpaceBeginningPartColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-center w-full min-w-0 p-2 border-gray-200 min-h-[54px] border-bottom-2 backdrop-blur-md"
      {...props}
    />
  );
}

type CurrentChatTitleProps = Omit<ComponentProps<"div">, "leavesRoomForBuyButton"> & {
  leavesRoomForBuyButton: boolean | undefined;
};

function CurrentChatTitle({ leavesRoomForBuyButton, className, ...props }: CurrentChatTitleProps) {
  return (
    <div
      className={`flex items-center justify-end w-full font-semibold gap-x-2 text-black dark:text-white ms-auto ${leavesRoomForBuyButton ? "pe-32 sm:pe-48" : ""} ${className ?? ""}`}
      {...props}
    />
  );
}

function PinnedMessageCount(props: ComponentProps<"span">) {
  return (
    <span
      className="h-4 w-4 text-white text-xs font-normal rounded-full absolute bg-slate-500 -bottom-0.5 -end-0.5"
      {...props}
    />
  );
}
