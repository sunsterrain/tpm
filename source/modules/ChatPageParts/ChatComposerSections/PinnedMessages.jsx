import { Stack } from "../../components/ui/Stack.jsx";
import { ConversationMessages } from "../../MessageContent.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
import { Box } from "../../components/ui/Box.jsx";
export function PinnedMessages({
  allPlugins,
  handlePinMessage,
  scrollToMessageIndex,
  contentWidth3: contentWidth,
  fontSize2: fontSize,
  handleWebSearchSourcesClick,
  lookupPluginByCallParam,
  messages,
  renderAvatar,
  setIsOpen3: setIsOpen,
  showKnowledgeBaseResults,
  showOpenInCodePen,
}) {
  return (
    <Stack mt="6" mb="8">
      {messages
        .map((message, index) => ({
          ...message,
          index,
        }))
        .filter((item) => item.isPinned)
        .map((message) => (
          <Box
            data-element-id="chat-pinned-message-item"
            data-element-key={message.uuid}
            position="relative"
            rounded="md"
            my="4"
            cursor="pointer"
            fill="grayFaint"
            className="hover:first:[&>div]:bg-[unset] hover:bg-gray-100 dark:bg-zinc-800 dark:hover:bg-zinc-600"
            onClick={() => {
              setIsOpen(false);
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
                      (allPlugin) =>
                        allPlugin.id === message.function_call?.name ||
                        allPlugin.id === message.name,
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
              onConfirmed={() => handlePinMessage(message.index)}
              position="absolute"
              layer="10"
              className="-top-2 -end-2"
            >
              <CloseCircleIcon
                className={
                  "w-5 h-5 text-gray-400 hover:text-gray-600\n                      dark:text-zinc-100 dark:hover:text-zinc-400\n                    "
                }
              />
            </ConfirmationButton>
          </Box>
        ))}
    </Stack>
  );
}
