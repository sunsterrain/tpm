import { useCallback, useMemo, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { ConversationMessages } from "../chat/conversation/blocks/ConversationMessages.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { AttachmentViewerProvider } from "../attachments/AttachmentAndImageViewer.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../shared/constants/ApplicationConstants.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { useInstalledModels } from "../models/useInstalledModels.js";
import { Trans } from "@lingui/react";
import { MessageUserAvatarButton } from "../chat/conversation/MessageUserAvatarButton.jsx";
import { ChatAvatarContainer } from "../chat/conversation/ChatAvatarContainer.jsx";
import { MultiResponseGroup } from "../chat/conversation/MultiResponseGroup.jsx";
import { ToolCallDetails } from "../chat/conversation/ToolCallDetails.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { TOOLBOX_PLUGIN } from "../plugins/Toolbox.js";
import { Box } from "../../shared/ui/Box.jsx";
import {
  CharacterSummaryFrame,
  CurrentCharacterRow,
  EndOfChatSection,
  TrainingMRow,
  WelcomeMessageBox,
} from "./CharacterSummaryElements.jsx";

export function CharacterSummary({
  chat,
  overrideUserAvatar,
  botAvatar,
  shouldShowInteractiveHTML,
  collapseArtifacts,
  showKnowledgeBaseResults,
  showOpenInCodePen,
  showThinkingBlock,
}) {
  const [hideTrainingMessages, setHideTrainingMessages] = useState(true);
  const [toolCall, setToolCall] = useState(null);
  const [expandedMessageIDs, setExpandedMessageIDs] = useState(() => new Set());
  const character = chat?.character;
  const { getModelInfo } = useInstalledModels();
  const found = (chat?.messages || []).find(
    (message) => message.role === "system",
  );
  const items = useMemo(
    () => chat?.linkedPlugins || found?.plugins || [],
    [chat, found],
  );
  const userProfilePicURL =
    chat.userProfilePicURL || found?.userProfilePicURL || overrideUserAvatar;
  const trainingMessagesCount = useMemo(
    () =>
      (chat?.messages || []).filter(
        (message) => message.type === "training-message",
      ).length,
    [chat],
  );
  const toolResponsesByID = useMemo(
    () =>
      new Map(
        (chat.messages || [])
          .flatMap((message) =>
            message.type === "tm_multi_responses"
              ? (message.responses || []).flatMap(
                  (response) => response?.messages || [],
                )
              : message,
          )
          .filter((message) => message?.role === "tool" && message.tool_call_id)
          .map((item) => [item.tool_call_id, item]),
      ),
    [chat.messages],
  );
  const getToolResultMessage = useCallback(
    (streamedToolCall) => toolResponsesByID.get(streamedToolCall?.id),
    [toolResponsesByID],
  );
  const handleToolCallClick = useCallback(({ toolCall }) => {
    setToolCall(toolCall);
  }, []);
  const handleArtifactSelect = useCallback((previousState2) => {
    setExpandedMessageIDs((previousState) =>
      new Set(previousState).add(previousState2),
    );
  }, []);
  const _ = useCallback(
    (call) => {
      const plugins = [
        ...BuiltInPluginCatalog,
        ...items,
        SEARCH_KB_PLUGIN,
        READ_KB_DOCUMENT_PLUGIN,
        ATTACHMENTS_PLUGIN,
        TOOLBOX_PLUGIN,
      ];
      if (call.pluginUUID) {
        const found = plugins.find((plugin) => plugin.uuid === call.pluginUUID);
        if (found) return found;
      }
      if (call.function)
        return plugins.find((plugin) =>
          Array.isArray(plugin.mcpDetails?.tools)
            ? plugin.mcpDetails.tools.some(
                (tool) => tool === call.function.name,
              )
            : plugin.id === call.function.name ||
              getPluginFunctions(plugin).some(
                (pluginFunction) =>
                  pluginFunction.openaiSpec?.name === call.function.name,
              ),
        );
    },
    [items],
  );
  const findCharacterByID = useCallback(
    (id) => ({
      id,
    }),
    [],
  );
  const renderAvatar = useCallback(
    (message, iconUrl) => (
      <MessageUserAvatarButton
        message={message}
        fallbackCharacter={character}
        fallbackModel={chat.model}
        fallbackAvatarURL={iconUrl || botAvatar}
        findCharacterByID={findCharacterByID}
        userProfilePicURL={userProfilePicURL}
        lookupPluginByCallParam={_}
      />
    ),
    [character, chat.model, botAvatar, findCharacterByID, userProfilePicURL, _],
  );
  return (
    <AttachmentViewerProvider attachmentRegistry={chat.attachmentRegistry}>
      <div>
        {character ? (
          <CurrentCharacterRow data-element-id="current-character">
            <Column align="center" justify="center" gap="4">
              <ResolvedImageAndCharacterAvatar
                character={character}
                size="default"
              />
              <Stack textAlign="center">
                <Stack textSize="lg" weight="semibold" className="text-balance">
                  {character.title}
                </Stack>{" "}
                {character.description ? (
                  <Box
                    data-element-id="current-character-description"
                    tone="body"
                    textSize="sm"
                    preLine
                  >
                    {character.description}
                  </Box>
                ) : null}
              </Stack>
            </Column>
          </CurrentCharacterRow>
        ) : null}
        {trainingMessagesCount > 0 && hideTrainingMessages ? (
          <TrainingMRow>
            <Trans
              id="fmLRjM"
              /* {trainingMessagesCount} training messages hidden */ values={{
                trainingMessagesCount,
              }}
            />
            <LinkButton
              data-element-id="simple-chat-show-training-messages-button"
              weight="semibold"
              onClick={() => setHideTrainingMessages(false)}
            >
              <Trans id="fNqU0V" /* (Show) */ />
            </LinkButton>
          </TrainingMRow>
        ) : null}
        <CharacterSummaryFrame>
          <ChatAvatarContainer
            messages={chat.messages}
            showThinkingBlock={showThinkingBlock}
            renderAvatar={renderAvatar}
            activityGroupClassName="px-4 max-w-2xl mx-auto"
            lookupPluginByCallParam={_}
            renderMessage={({ message, index, renderOnly, suppressAvatar }) => {
              const renderMessage = ({
                message: message2,
                responseID,
                renderOnly,
                suppressAvatar,
                showAvatar = true,
              }) => {
                const found = message.responses?.find(
                  (response) => response?.id === responseID,
                );
                const model = message2.model || found?.model || chat.model;
                const modelInfo = found?.modelInfo || getModelInfo(model);
                const artifactsPinned =
                  collapseArtifacts && !expandedMessageIDs.has(message2.uuid);
                return (
                  <Stack mb="2">
                    <ConversationMessages
                      fontSize="small"
                      showSystemMessage={!character}
                      hideTrainingMessages={hideTrainingMessages}
                      modelLabel={modelInfo?.title || model}
                      message={message2}
                      renderOnlyPart={renderOnly}
                      showAvatar={showAvatar}
                      invisibleAvatar={suppressAvatar}
                      showActions={false}
                      renderAvatar={(props) =>
                        renderAvatar(
                          {
                            ...props,
                            model: props.model || model,
                          },
                          modelInfo?.iconUrl,
                        )
                      }
                      functionInfo={
                        message2.function_call || message2.role === "function"
                          ? items.find(
                              (item) =>
                                item.id === message2.function_call?.name ||
                                item.id === message2.name,
                            )
                          : null
                      }
                      lookupPluginByCallParam={_}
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
                  lookupPluginByCallParam={_}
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
        <EndOfChatSection>
          <Trans id="oGPAOk" /* End of Chat */ />
        </EndOfChatSection>
        <AppDialog
          data-element-id="simple-chat-tool-call-dialog"
          open={toolCall}
          setOpen={setToolCall}
          extraWide={true}
          position="top"
        >
          {toolCall ? (
            <ToolCallDetails
              toolCall={toolCall}
              lookupPluginByCallParam={_}
              getToolResultMessage={getToolResultMessage}
            />
          ) : null}
        </AppDialog>
      </div>
    </AttachmentViewerProvider>
  );
}
