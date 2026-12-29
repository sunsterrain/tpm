import {
  useWorkspaceOptions,
  useChatSession,
  useComposerModel,
  useMessageActions,
  useChatPanels,
} from "./context/composerContexts.ts";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { CloseCircleIcon } from "../../../shared/icons/libraryIcons.ts";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { Message, Plugin } from "../../../shared/types";

function ChatPinnedMessageItem(props: StackProps) {
  return (
    <Box
      position="relative"
      rounded="md"
      my="4"
      cursor="pointer"
      fill="grayFaint"
      className="hover:first:[&>div]:bg-[unset] hover:bg-gray-100 dark:bg-zinc-800 dark:hover:bg-zinc-600"
      {...props}
    />
  );
}

function UnpinMessageIcon(props: {}) {
  return (
    <CloseCircleIcon
      className="w-5 h-5 text-gray-400 hover:text-gray-600
                      dark:text-zinc-100 dark:hover:text-zinc-400
                    "
      {...props}
    />
  );
}

export function PinnedMessages() {
  const { allPlugins, showOpenInCodePen, showKnowledgeBaseResults, fontSize, contentWidth } =
    useWorkspaceOptions();
  const { messages, scrollToMessageIndex } = useChatSession();
  const { lookupPluginByCallParam } = useComposerModel();
  const { togglePinnedMessage, handleWebSearchSourcesClick, renderAvatar } = useMessageActions();
  const { dialogs } = useChatPanels();

  return (
    <Stack mt="6" mb="8">
      {messages
        .map((message: Message, index: number) => ({
          ...message,
          index,
        }))
        .filter((item: any) => item.isPinned)
        .map((message: Message) => (
          <ChatPinnedMessageItem
            data-element-id="chat-pinned-message-item"
            data-element-key={message.uuid}
            onClick={() => {
              dialogs.pinnedMessages.setOpen(false);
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
                      (plugin: Plugin) =>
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
