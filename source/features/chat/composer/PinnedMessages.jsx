import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useMessageActions,
  useChatPanels,
} from "./context/composerContexts.js";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { ChatPinnedMessageItem, UnpinMessageIcon } from "./PinnedMessagesElements.jsx";

export function PinnedMessages() {
  const { allPlugins, showOpenInCodePen, showKnowledgeBaseResults, fontSize, contentWidth } =
    useWorkspaceOptions();
  const { messages, scrollToMessageIndex } = useChatSession();
  const { lookupPluginByCallParam } = useComposerModel();
  const { togglePinnedMessage, handleWebSearchSourcesClick, renderAvatar } = useMessageActions();
  const { setIsPinnedMessagesOpen } = useChatPanels();

  return (
    <Stack mt="6" mb="8">
      {messages
        .map((message, index) => ({
          ...message,
          index,
        }))
        .filter((item) => item.isPinned)
        .map((message) => (
          <ChatPinnedMessageItem
            data-element-id="chat-pinned-message-item"
            data-element-key={message.uuid}
            onClick={() => {
              setIsPinnedMessagesOpen(false);
              scrollToMessageIndex(message.index);
            }}
            key={message.index}
          >
            <ConversationMessages
              showActions={false}
              message={message}
              onWebSearchSourcesClick={handleWebSearchSourcesClick}
              lookupPluginByCallParam={lookupPluginByCallParam}
              functionInfo={
                message.function_call || message.role === "function"
                  ? allPlugins.find(
                      (plugin) =>
                        plugin.id === message.function_call?.name || plugin.id === message.name,
                    )
                  : null
              }
              fontSize={fontSize}
              showTimestamp={false}
              renderAvatar={renderAvatar}
              contentWidth={contentWidth}
              showKnowledgeBaseResults={showKnowledgeBaseResults}
              showOpenInCodePen={showOpenInCodePen}
            />
            <ConfirmationButton
              data-element-id="chat-pinned-message-unpin-button"
              onConfirmed={() => togglePinnedMessage(message.index)}
              position="absolute"
              layer="10"
              className="-top-2 -end-2"
            >
              <UnpinMessageIcon />
            </ConfirmationButton>
          </ChatPinnedMessageItem>
        ))}
    </Stack>
  );
}
