import type { Message } from "../../../shared/types";
import { useEmbeddedChatSession } from "./useEmbeddedChatSession.ts";
import { EmbeddedChatToolbar } from "./EmbeddedChatToolbar.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { useLingui } from "@lingui/react";
import { ConversationMessages } from "../conversation/blocks/ConversationMessages.tsx";
import { AttachmentViewerProvider } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useCallback } from "react";
import { getPluginResponseData } from "../../plugins/pluginExecution.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { ItalicEmptyNote } from "../ui/ItalicEmptyNote.tsx";
import {
  EmbeddedErrorBox,
  EmbeddedMessages,
  EnabledPluginsColumn,
} from "./EmbeddedChatElements.tsx";
import type { Plugin, ToolCall } from "../../../shared/types";
import type { SetStateAction } from "react";

/** The plugin a tool call belongs to: by its own id, or by the function name it calls. */
function findPluginForToolCall(plugins: Plugin[], toolCall: ToolCall) {
  if (toolCall.pluginUUID)
    return plugins.find((plugin: Plugin) => plugin.uuid === toolCall.pluginUUID);
  if (!toolCall.function) return undefined;
  const functionName = toolCall.function.name;
  return plugins.find((plugin: Plugin) =>
    Array.isArray(plugin.mcpDetails?.tools)
      ? plugin.mcpDetails.tools.some((tool) => tool === functionName)
      : plugin.id === functionName,
  );
}

interface EmbeddedChatProps {
  plugins?: Plugin[];
  pluginsUserSettings?: Record<string, Record<string, any>>;
  onToolCallDetailsClick?: (event: {
    functionArguments: any;
    toolResponse: string | Record<string, any> | null | undefined;
    error: any;
  }) => void;
  defaultModel?: string;
  onModelChange?: (modelID: string) => void;
  withBorders?: boolean;
  showRegenerate?: boolean;
  showModelPicker?: boolean;
  maxHeight?: string;
  emptyPlaceholder?: string;
  defaultInputText?: string;
  implicitHistoryMessages?: Message[];
  initialAttachmentRegistry?: Record<string, any> | (() => Record<string, any>);
  onEscapeWithoutContent?: () => void;
}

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
}: EmbeddedChatProps) {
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
    (toolCall: ToolCall | undefined) =>
      addedMessages.find(
        (addedMessage) =>
          addedMessage.role === "tool" && addedMessage.tool_call_id === toolCall?.id,
      ),
    [addedMessages],
  );
  const handleToolCallClick = useCallback(
    ({ toolCall }: { toolCall?: ToolCall }) => {
      const toolResultMessage = getToolResultMessage(toolCall);
      onToolCallDetailsClick?.({
        functionArguments: tryParseJson(toolCall!.function.arguments),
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
    (toolCall: ToolCall) => findPluginForToolCall(plugins, toolCall),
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
              onModelChange?.(newModel as string);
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
          {addedMessages.map((addedMessage, index: number) => (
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
