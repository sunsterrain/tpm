import { ChatAvatarContainer } from "../chat/conversation/ChatAvatarContainer.tsx";

import { ChatMessage } from "../chat/conversation/blocks/ChatMessage.tsx";
import { findCalledPlugin } from "../chat/conversation/findCalledPlugin.ts";
import { MultiResponseGroup } from "../chat/conversation/MultiResponseGroup.tsx";
import type { AgentSummary, Chat, Message, ToolCall } from "../../shared/types";
import type { Key } from "react";

interface CharacterSummaryMessagesProps {
  chat: Chat;
  showThinkingBlock: boolean;
  renderAvatar: any;
  lookupPluginByCallParam: (call: { function: { name: string; arguments: string } }) => void;
  getModelInfo: (defaultModel: string) => any;
  collapseArtifacts: boolean | undefined;
  expandedMessageIDs: Set<unknown>;
  character: AgentSummary | null | undefined;
  items: any[];
  getToolResultMessage: (streamedToolCall: ToolCall) => void;
  handleToolCallClick: (value: { toolCall?: ToolCall }) => void;
  handleArtifactSelect: (messageID: string) => void;
  showKnowledgeBaseResults: boolean | undefined;
  showOpenInCodePen: boolean | undefined;
}

interface LocalInput {
  message: Message;
  index: Key;
  renderOnly: boolean;
  suppressAvatar: boolean;
}

interface SummaryMessageProps {
  summary: CharacterSummaryMessagesProps;
  /** The message of the chat, which holds the responses when more than one model replied. */
  sourceMessage: Message;
  message: Message;
  responseID?: string;
  renderOnly: boolean;
  suppressAvatar: boolean;
  showAvatar?: boolean;
}

/** One message of the preview, or one reply of a message that several models answered. */
function SummaryMessage({
  summary,
  sourceMessage,
  message,
  responseID,
  renderOnly,
  suppressAvatar,
  showAvatar = true,
}: SummaryMessageProps) {
  const {
    chat,
    showThinkingBlock,
    renderAvatar,
    lookupPluginByCallParam,
    getModelInfo,
    collapseArtifacts,
    expandedMessageIDs,
    character,
    items,
    getToolResultMessage,
    handleToolCallClick,
    handleArtifactSelect,
    showKnowledgeBaseResults,
    showOpenInCodePen,
  } = summary;
  const matchingResponse = sourceMessage.responses?.find((response) => response?.id === responseID);
  const model = message.model || matchingResponse?.model || chat.model;
  const modelInfo = matchingResponse?.modelInfo || getModelInfo(model);
  const artifactsPinned = collapseArtifacts && !expandedMessageIDs.has(message.uuid);
  return (
    <div className="mb-2">
      <ChatMessage
        message={message}
        renderOnlyPart={renderOnly}
        showSystemMessage={!character}
        showActions={false}
        appearance={{
          fontSize: "small",
          showAvatar,
          invisibleAvatar: suppressAvatar,
          renderAvatar: (avatarMessage: Message) =>
            renderAvatar(
              { ...avatarMessage, model: avatarMessage.model || model },
              modelInfo?.iconUrl,
            ),
          showOpenInCodePen,
          showThinkingBlock,
        }}
        artifacts={{
          artifactsPinned,
          showPinArtifact: artifactsPinned,
          onArtifactSelect: handleArtifactSelect,
        }}
        tools={{
          functionInfo: findCalledPlugin(items, message),
          lookupPluginByCallParam,
          getToolResultMessage,
          showKnowledgeBaseResults,
          onToolCallClick: handleToolCallClick,
        }}
      />
    </div>
  );
}

export function CharacterSummaryMessages(props: CharacterSummaryMessagesProps) {
  const { chat, showThinkingBlock, renderAvatar, lookupPluginByCallParam, getModelInfo } = props;
  return (
    <div className="chat-messages-container mx-auto w-full pb-10">
      <ChatAvatarContainer
        messages={chat.messages}
        showThinkingBlock={showThinkingBlock}
        renderAvatar={renderAvatar}
        activityGroupClassName="px-4 max-w-2xl mx-auto"
        lookupPluginByCallParam={lookupPluginByCallParam}
        renderMessage={({ message, index, renderOnly, suppressAvatar }: LocalInput) =>
          message.type === "tm_multi_responses" ? (
            <MultiResponseGroup
              readOnly={true}
              showThinkingBlock={showThinkingBlock}
              message={message}
              getModelInfo={getModelInfo}
              renderMessage={(part: any) => (
                <SummaryMessage {...part} summary={props} sourceMessage={message} />
              )}
              renderAvatar={renderAvatar}
              lookupPluginByCallParam={lookupPluginByCallParam}
              key={message.uuid || index}
            />
          ) : (
            <div className="px-4 rounded-lg max-w-2xl mx-auto" key={message.uuid || index}>
              <SummaryMessage
                summary={props}
                sourceMessage={message}
                message={message}
                renderOnly={renderOnly}
                suppressAvatar={suppressAvatar}
              />
            </div>
          )
        }
      />
    </div>
  );
}
