import { useEmbeddedChatSession } from "./useEmbeddedChatSession.js";
import { EmbeddedChatToolbar } from "./EmbeddedChatToolbar.jsx";
import { findPluginForToolCall } from "./findPluginForToolCall.js";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { useLingui } from "@lingui/react";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.jsx";
import { AttachmentViewerProvider } from "../../attachments/AttachmentAndImageViewer.jsx";
import { useCallback } from "react";
import { getPluginResponseData } from "../../plugins/pluginExecution.js";
import { tryParseJson } from "../../../shared/utils/data.js";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { ItalicEmptyNote } from "../ui/ItalicEmptyNote.jsx";
import {
  EmbeddedErrorBox,
  EmbeddedMessages,
  EnabledPluginsColumn,
} from "./EmbeddedChatElements.jsx";

export function EmbeddedChat({
  plugins = [],
  pluginsUserSettings = {},
  onToolCallDetailsClick,
  defaultModel = "gpt-4o",
  onModelChange,
  withBorders = true,
  showRegenerate = true,
  showModelPicker = true,
  maxHeight,
  emptyPlaceholder,
  defaultInputText,
  implicitHistoryMessages = [],
  initialAttachmentRegistry = {},
  onEscapeWithoutContent,
}) {
  const { _ } = useLingui();
  const {
    model,
    setModel,
    availableModels,
    isResponding,
    addedMessages,
    attachmentRegistry,
    errorMessage,
    messageListRef,
    chatInputRef,
    canRegenerate,
    sendMessage,
    regenerate,
    startOver,
  } = useEmbeddedChatSession({
    plugins,
    pluginsUserSettings,
    defaultModel,
    implicitHistoryMessages,
    initialAttachmentRegistry,
  });
  const getToolResultMessage = useCallback(
    (toolCall) =>
      addedMessages.find(
        (addedMessage) =>
          addedMessage.role === "tool" && addedMessage.tool_call_id === toolCall?.id,
      ),
    [addedMessages],
  );
  const handleToolCallClick = useCallback(
    ({ toolCall }) => {
      const toolResultMessage = getToolResultMessage(toolCall);
      onToolCallDetailsClick?.({
        functionArguments: tryParseJson(toolCall.function.arguments),
        toolResponse: getPluginResponseData(toolResultMessage),
        error:
          toolResultMessage?.format === "error"
            ? toolResultMessage.content ||
              _({
                id: "OvFVjH" /* Tool execution failed */,
              })
            : null,
      });
    },
    [getToolResultMessage, onToolCallDetailsClick, _],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall) => findPluginForToolCall(plugins, toolCall),
    [plugins],
  );
  return (
    <AttachmentViewerProvider attachmentRegistry={attachmentRegistry}>
      <EnabledPluginsColumn
        line={withBorders ? "slateGlass" : undefined}
        rounded={withBorders ? "xl" : undefined}
        bordered={withBorders}
        style={{
          maxHeight: maxHeight || "80vh",
        }}
      >
        {plugins.length || showModelPicker ? (
          <EmbeddedChatToolbar
            plugins={plugins}
            showModelPicker={showModelPicker}
            availableModels={availableModels}
            model={model}
            onChangeModel={(newModel) => {
              setModel(newModel);
              onModelChange?.(newModel);
            }}
            onStartOver={startOver}
          />
        ) : null}
        <EmbeddedMessages ref={messageListRef}>
          {addedMessages.length === 0 ? (
            <ItalicEmptyNote>
              {emptyPlaceholder ||
                _({
                  id: "lOG7Xw" /* No messages yet. Start the conversation! */,
                })}
            </ItalicEmptyNote>
          ) : null}
          {addedMessages.map((addedMessage, index) => (
            <Stack px="4" rounded="lg" mb="2" key={index}>
              <ConversationMessages
                fontSize="small"
                message={addedMessage}
                showActions={false}
                showAvatar={false}
                showThinkingBlock={true}
                onToolCallClick={handleToolCallClick}
                getToolResultMessage={getToolResultMessage}
                lookupPluginByCallParam={lookupPluginByCallParam}
              />
            </Stack>
          ))}
          {errorMessage ? (
            <EmbeddedErrorBox>
              <Paragraph scale="sm">{errorMessage}</Paragraph>
            </EmbeddedErrorBox>
          ) : null}
          {isResponding ? (
            <Stack px="6" my="4">
              <LoadingSpinner />
            </Stack>
          ) : null}
        </EmbeddedMessages>
        <div>
          <EmbeddedChatInput
            ref={chatInputRef}
            onSend={sendMessage}
            showRegenerate={showRegenerate && canRegenerate}
            onRegenerate={regenerate}
            disabled={isResponding}
            defaultInputText={defaultInputText}
            onEscapeWithoutContent={onEscapeWithoutContent}
          />
        </div>
      </EnabledPluginsColumn>
    </AttachmentViewerProvider>
  );
}
