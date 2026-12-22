import * as React from "react";
import { ToolboxSection6 } from "../ChatPage.jsx";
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
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { Trans } from "@lingui/react";
import { MessageUserAvatarButtonView } from "./MessageUserAvatarButtonView.jsx";
import { ChatAvatarContainerView } from "./ChatAvatarContainerView.jsx";
import { MultiResponseGroup } from "./MultiResponseGroup.jsx";
import { ToolCallDetails } from "./ToolCallDetails.jsx";
import { Stack } from "../components/ui/Stack.jsx";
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
  let [hideTrainingMessages, setHideTrainingMessages] = React.useState(true),
    [toolCall, setToolCall] = React.useState(null),
    [state, setState] = React.useState(() => new Set()),
    character = chat?.character,
    { getModelInfo } = InstalledModelsHook(),
    found = (chat?.messages || []).find((item) => "system" === item.role),
    items = React.useMemo(
      () => chat?.linkedPlugins || found?.plugins || [],
      [chat, found],
    ),
    userProfilePicURL =
      chat.userProfilePicURL || found?.userProfilePicURL || overrideUserAvatar,
    value = React.useMemo(
      () =>
        (chat?.messages || []).filter(
          (item) => "training-message" === item.type,
        ).length,
      [chat],
    ),
    value2 = React.useMemo(
      () =>
        new Map(
          (chat.messages || [])
            .flatMap((item) =>
              "tm_multi_responses" === item.type
                ? (item.responses || []).flatMap(
                    (item2) => item2?.messages || [],
                  )
                : item,
            )
            .filter((item) => item?.role === "tool" && item.tool_call_id)
            .map((item) => [item.tool_call_id, item]),
        ),
      [chat.messages],
    ),
    getToolResultMessage = React.useCallback(
      (value3) => value2.get(value3?.id),
      [value2],
    ),
    handleToolCallClick = React.useCallback(({ toolCall: toolCall2 }) => {
      setToolCall(toolCall2);
    }, []),
    handleArtifactSelect = React.useCallback((value3) => {
      setState((previousState) => new Set(previousState).add(value3));
    }, []),
    _ = React.useCallback(
      (value3) => {
        let items2 = [
          ...BuiltInPluginCatalog,
          ...items,
          SEARCH_KB_PLUGIN,
          READ_KB_DOCUMENT_PLUGIN,
          ATTACHMENTS_PLUGIN,
          ToolboxSection6.f,
        ];
        if (value3.pluginUUID) {
          let found2 = items2.find((item) => item.uuid === value3.pluginUUID);
          if (found2) return found2;
        }
        if (value3.function)
          return items2.find((item) =>
            Array.isArray(item.mcpDetails?.tools)
              ? item.mcpDetails.tools.some(
                  (tool) => tool === value3.function.name,
                )
              : item.id === value3.function.name ||
                getPluginFunctions(item).some(
                  (item2) => item2.openaiSpec?.name === value3.function.name,
                ),
          );
      },
      [items],
    ),
    findCharacterByID = React.useCallback(
      (value3) => ({
        id: value3,
      }),
      [],
    ),
    renderAvatar = React.useCallback(
      (value3, value4) => (
        <MessageUserAvatarButtonView
          message={value3}
          fallbackCharacter={character}
          fallbackModel={chat.model}
          fallbackAvatarURL={value4 || botAvatar}
          findCharacterByID={findCharacterByID}
          userProfilePicURL={userProfilePicURL}
          lookupPluginByCallParam={_}
        />
      ),
      [
        character,
        chat.model,
        botAvatar,
        findCharacterByID,
        userProfilePicURL,
        _,
      ],
    );
  return (
    <AttachmentViewerProvider attachmentRegistry={chat.attachmentRegistry}>
      <div>
        {character ? (
          <Stack
            data-element-id="current-character"
            px="4"
            layout="row"
            align="center"
            justify="center"
            mb="8"
            className="max-w-md"
            mx="auto"
          >
            <Stack
              layout="row"
              align="center"
              justify="center"
              gap="4"
              className="flex-col"
            >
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
            </Stack>
          </Stack>
        ) : null}
        {value > 0 && hideTrainingMessages ? (
          <Stack
            px="2"
            layout="row"
            align="center"
            justify="center"
            mt="8"
            mb="2"
            className="text-gray-500"
            weight="semibold"
            textSize="sm"
            gap="2"
          >
            <Trans
              id="fmLRjM"
              values={{
                trainingMessagesCount: value,
              }}
            />
            <button
              data-element-id="simple-chat-show-training-messages-button"
              className="text-blue-500 hover:underline font-semibold"
              onClick={() => setHideTrainingMessages(false)}
            >
              <Trans id="fNqU0V" />
            </button>
          </Stack>
        ) : null}
        <Stack className="chat-messages-container" mx="auto" fullWidth pb="10">
          <ChatAvatarContainerView
            messages={chat.messages}
            showThinkingBlock={showThinkingBlock}
            renderAvatar={renderAvatar}
            activityGroupClassName="px-4 max-w-2xl mx-auto"
            lookupPluginByCallParam={_}
            renderMessage={({ message, index, renderOnly, suppressAvatar }) => {
              let renderMessage = ({
                message: message2,
                responseID,
                renderOnly: renderOnly2,
                suppressAvatar: suppressAvatar2,
                showAvatar = true,
              }) => {
                let found2 = message.responses?.find(
                    (response) => response?.id === responseID,
                  ),
                  model = message2.model || found2?.model || chat.model,
                  modelInfo = found2?.modelInfo || getModelInfo(model),
                  isMissing = collapseArtifacts && !state.has(message2.uuid);
                return (
                  <Stack mb="2">
                    <ConversationMessages
                      fontSize="small"
                      showSystemMessage={!character}
                      hideTrainingMessages={hideTrainingMessages}
                      modelLabel={modelInfo?.title || model}
                      message={message2}
                      renderOnlyPart={renderOnly2}
                      showAvatar={showAvatar}
                      invisibleAvatar={suppressAvatar2}
                      showActions={false}
                      renderAvatar={(value3) =>
                        renderAvatar(
                          {
                            ...value3,
                            model: value3.model || model,
                          },
                          modelInfo?.iconUrl,
                        )
                      }
                      functionInfo={
                        message2.function_call || "function" === message2.role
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
              return "tm_multi_responses" === message.type ? (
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
          <Trans id="oGPAOk" />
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
