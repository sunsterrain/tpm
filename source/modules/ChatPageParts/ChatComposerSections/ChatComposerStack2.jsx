import { Stack } from "../../components/ui/Stack.jsx";
import { ConversationMessages } from "../../MessageContent.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { CloseCircleIcon } from "../../icons/ReactIconsMediumPack.jsx";
export function ChatComposerStack2({
  allPlugins,
  callback46,
  callback48,
  contentWidth3,
  fontSize2,
  handleWebSearchSourcesClick,
  lookupPluginByCallParam,
  messages,
  renderAvatar,
  setIsOpen3,
  showKnowledgeBaseResults,
  showOpenInCodePen,
}) {
  return (
    <Stack mt="6" mb="8">
      {messages
        .map((message, index) => ({
          ...message,
          index: index,
        }))
        .filter((item) => item.isPinned)
        .map((item) => (
          <div
            data-element-id="chat-pinned-message-item"
            data-element-key={item.uuid}
            className={
              "my-4 relative hover:first:[&>div]:bg-[unset] bg-gray-50 hover:bg-gray-100 rounded-md cursor-pointer\n                    dark:bg-zinc-800 dark:hover:bg-zinc-600\n                  "
            }
            onClick={() => {
              setIsOpen3(false);
              callback48(item.index);
            }}
            key={item.index}
          >
            <ConversationMessages
              showActions={false}
              message={item}
              onWebSearchSourcesClick={handleWebSearchSourcesClick}
              lookupPluginByCallParam={lookupPluginByCallParam}
              functionInfo={
                item.function_call || "function" === item.role
                  ? allPlugins.find(
                      (allPlugin) =>
                        allPlugin.id === item.function_call?.name ||
                        allPlugin.id === item.name,
                    )
                  : null
              }
              fontSize={fontSize2}
              showTimestamp={false}
              renderAvatar={renderAvatar}
              contentWidth={contentWidth3}
              showKnowledgeBaseResults={showKnowledgeBaseResults}
              showOpenInCodePen={showOpenInCodePen}
            />
            <ConfirmationButton
              data-element-id="chat-pinned-message-unpin-button"
              onConfirmed={() => callback46(item.index)}
              className="absolute -top-2 -end-2 z-10"
            >
              <CloseCircleIcon
                className={
                  "w-5 h-5 text-gray-400 hover:text-gray-600\n                      dark:text-zinc-100 dark:hover:text-zinc-400\n                    "
                }
              />
            </ConfirmationButton>
          </div>
        ))}
    </Stack>
  );
}
