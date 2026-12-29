import { CharacterSummaryFrame, WelcomeMessageBox } from "./CharacterSummaryElements.tsx";
import { ChatAvatarContainer } from "../chat/conversation/ChatAvatarContainer.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ConversationMessages } from "../chat/conversation/blocks/ConversationMessages.tsx";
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
  hideTrainingMessages: boolean;
  items: any[];
  getToolResultMessage: (streamedToolCall: ToolCall) => void;
  handleToolCallClick: (value: { toolCall?: ToolCall }) => void;
  shouldShowInteractiveHTML: boolean | undefined;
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

interface RenderMessageInput {
  message: Message;
  responseID?: string;
  renderOnly: boolean;
  suppressAvatar: boolean;
  showAvatar?: boolean;
}

export function CharacterSummaryMessages({
  chat,
  showThinkingBlock,
  renderAvatar,
  lookupPluginByCallParam,
  getModelInfo,
  collapseArtifacts,
  expandedMessageIDs,
  character,
  hideTrainingMessages,
  items,
  getToolResultMessage,
  handleToolCallClick,
  shouldShowInteractiveHTML,
  handleArtifactSelect,
  showKnowledgeBaseResults,
  showOpenInCodePen,
}: CharacterSummaryMessagesProps) {
  return (
    <CharacterSummaryFrame>
      <ChatAvatarContainer
        messages={chat.messages}
        showThinkingBlock={showThinkingBlock}
        renderAvatar={renderAvatar}
        activityGroupClassName="px-4 max-w-2xl mx-auto"
        lookupPluginByCallParam={lookupPluginByCallParam}
        renderMessage={({ message, index, renderOnly, suppressAvatar }: LocalInput) => {
          const renderMessage = ({
            message: repliedMessage,
            responseID,
            renderOnly,
            suppressAvatar,
            showAvatar = true,
          }: RenderMessageInput) => {
            const matchingResponse = message.responses?.find(
              (response) => response?.id === responseID,
            );
            const model = repliedMessage.model || matchingResponse?.model || chat.model;
            const modelInfo = matchingResponse?.modelInfo || getModelInfo(model);
            const artifactsPinned =
              collapseArtifacts && !expandedMessageIDs.has(repliedMessage.uuid);
            return (
              <Stack mb="2">
                <ConversationMessages
                  fontSize="small"
                  showSystemMessage={!character}
                  hideTrainingMessages={hideTrainingMessages}
                  modelLabel={modelInfo?.title || model}
                  message={repliedMessage}
                  renderOnlyPart={renderOnly}
                  showAvatar={showAvatar}
                  invisibleAvatar={suppressAvatar}
                  showActions={false}
                  renderAvatar={(props: { model: string | null | undefined }) =>
                    renderAvatar(
                      {
                        ...props,
                        model: props.model || model,
                      },
                      modelInfo?.iconUrl,
                    )
                  }
                  functionInfo={
                    repliedMessage.function_call || repliedMessage.role === "function"
                      ? items.find(
                          (item) =>
                            item.id === repliedMessage.function_call?.name ||
                            item.id === repliedMessage.name,
                        )
                      : null
                  }
                  lookupPluginByCallParam={lookupPluginByCallParam}
                  getToolResultMessage={getToolResultMessage}
                  onToolCallClick={handleToolCallClick}
                  shouldShowInteractiveHTML={shouldShowInteractiveHTML}
                  artifactsPinned={artifactsPinned}
                  showPinArtifact={artifactsPinned}
                  onArtifactSelect={handleArtifactSelect}
                  showKnowledgeBaseResults={showKnowledgeBaseResults}
                  showOpenInCodePen={showOpenInCodePen}
                  showThinkingBlock={showThinkingBlock}
                />
              </Stack>
            );
          };
          return message.type === "tm_multi_responses" ? (
            <MultiResponseGroup
              readOnly={true}
              showThinkingBlock={showThinkingBlock}
              message={message}
              getModelInfo={getModelInfo}
              renderMessage={renderMessage}
              renderAvatar={renderAvatar}
              lookupPluginByCallParam={lookupPluginByCallParam}
              key={message.uuid || index}
            />
          ) : (
            <WelcomeMessageBox key={message.uuid || index}>
              {renderMessage({
                message,
                renderOnly,
                suppressAvatar,
              })}
            </WelcomeMessageBox>
          );
        }}
      />
    </CharacterSummaryFrame>
  );
}
