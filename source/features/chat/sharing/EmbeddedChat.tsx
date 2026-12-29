import type { Message, Plugin, ToolCall } from "../../../shared/types";
import { useEmbeddedChatSession } from "./useEmbeddedChatSession.ts";
import { EmbeddedChatToolbar } from "./EmbeddedChatToolbar.tsx";

import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { useLingui } from "@lingui/react";
import { ChatMessage } from "../conversation/blocks/ChatMessage.tsx";
import { AttachmentViewerProvider } from "../../attachments/AttachmentAndImageViewer.tsx";
import { useCallback } from "react";
import { useStableObject } from "../../../shared/hooks/useStableObject.ts";
import { getPluginResponseData } from "../../plugins/pluginExecution.ts";
import { tryParseJson } from "../../../shared/utils/data.ts";
import { EmbeddedChatInput } from "../../attachments/EmbeddedChatInput.tsx";

import { ItalicEmptyNote } from "../ui/ItalicEmptyNote.tsx";

const MESSAGE_APPEARANCE = { fontSize: "small", showAvatar: false, showThinkingBlock: true };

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
  const { _: translate } = useLingui();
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
            ? toolResultMessage.content || translate("Tool execution failed")
            : null,
      });
    },
    [getToolResultMessage, onToolCallDetailsClick, translate],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall: ToolCall) => findPluginForToolCall(plugins, toolCall),
    [plugins],
  );
  const messageTools = useStableObject({
    lookupPluginByCallParam,
    getToolResultMessage,
    onToolCallClick: handleToolCallClick,
  });
  return (
    <AttachmentViewerProvider attachmentRegistry={attachmentRegistry}>
      <div
        className={`flex flex-col gap-4 p-4 h-full bg-white dark:bg-white/5 ${withBorders ? "border-slate-200 dark:border-white/10" : ""} ${withBorders ? "rounded-xl" : ""} ${withBorders ? "border" : ""}`}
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
        <div
          className="max-w-2xl mx-auto w-full flex-grow overflow-y-auto custom-scrollbar"
          ref={messageListRef}
        >
          {addedMessages.length === 0 ? (
            <ItalicEmptyNote>
              {emptyPlaceholder || translate("No messages yet. Start the conversation!")}
            </ItalicEmptyNote>
          ) : null}
          {addedMessages.map((addedMessage, index: number) => (
            <div className="px-4 rounded-lg mb-2" key={index}>
              <ChatMessage
                message={addedMessage}
                showActions={false}
                appearance={MESSAGE_APPEARANCE}
                tools={messageTools}
              />
            </div>
          ))}
          {errorMessage ? (
            <div className="px-4 py-2 bg-red-100 text-red-800 rounded-lg mb-2">
              <p className="text-sm">{errorMessage}</p>
            </div>
          ) : null}
          {isResponding ? (
            <div className="px-6 my-4">
              <LoadingSpinner />
            </div>
          ) : null}
        </div>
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
      </div>
    </AttachmentViewerProvider>
  );
}
