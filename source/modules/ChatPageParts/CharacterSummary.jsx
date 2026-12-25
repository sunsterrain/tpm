import { useCallback, useMemo, useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { ConversationMessages } from "../MessageContent.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { AttachmentViewerProvider } from "../chat/AttachmentAndImageViewer.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../state/ApplicationConstants.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { Trans } from "@lingui/react";
import { MessageUserAvatarButton } from "./MessageUserAvatarButton.jsx";
import { ChatAvatarContainer } from "./ChatAvatarContainer.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { ToolCallDetails } from "./ToolCallDetails.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TOOLBOX_PLUGIN } from "../Toolbox.jsx";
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
  const [state, setState] = useState(() => new Set());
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
    setState((previousState) => new Set(previousState).add(previousState2));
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
        const found = plugins.find((item) => item.uuid === call.pluginUUID);
        if (found) return found;
      }
      if (call.function)
        return plugins.find((item) =>
          Array.isArray(item.mcpDetails?.tools)
            ? item.mcpDetails.tools.some((tool) => tool === call.function.name)
            : item.id === call.function.name ||
              getPluginFunctions(item).some(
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
          <CenteredRow
            data-element-id="current-character"
            px="4"
            mb="8"
            className="max-w-md"
            mx="auto"
          >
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
                  <div
                    data-element-id="current-character-description"
                    className="text-sm text-slate-600 dark:text-slate-400 whitespace-pre-line"
                  >
                    {character.description}
                  </div>
                ) : null}
              </Stack>
            </Column>
          </CenteredRow>
        ) : null}
        {trainingMessagesCount > 0 && hideTrainingMessages ? (
          <CenteredRow
            px="2"
            mt="8"
            mb="2"
            className="text-gray-500"
            weight="semibold"
            textSize="sm"
            gap="2"
          >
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
          </CenteredRow>
        ) : null}
        <Stack className="chat-messages-container" mx="auto" fullWidth pb="10">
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
                const isMissing =
                  collapseArtifacts && !state.has(message2.uuid);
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
                      artifactsPinned={isMissing}
                      showPinArtifact={isMissing}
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
                <Stack
                  px="4"
                  rounded="lg"
                  className="max-w-2xl"
                  mx="auto"
                  key={message.uuid || index}
                >
                  {renderMessage({
                    message,
                    renderOnly,
                    suppressAvatar,
                  })}
                </Stack>
              );
            }}
          />
        </Stack>
        <Stack
          py="10"
          textAlign="center"
          textSize="xs"
          className="text-gray-500"
        >
          <Trans id="oGPAOk" /* End of Chat */ />
        </Stack>
        <AppDialog
          data-element-id="simple-chat-tool-call-dialog"
          open={toolCall}
          setOpen={setToolCall}
          wide2={true}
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
