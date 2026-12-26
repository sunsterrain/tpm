import { useCallback, useMemo, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { AttachmentViewerProvider } from "../attachments/AttachmentAndImageViewer.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.js";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../shared/constants/ApplicationConstants.js";
import { ATTACHMENTS_PLUGIN } from "../attachments/attachmentsPlugin.js";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.js";
import { useInstalledModels } from "../models/useInstalledModels.js";
import { Trans } from "@lingui/react";
import { MessageAvatar } from "../chat/conversation/MessageAvatar.jsx";
import { ToolCallDetails } from "../chat/conversation/ToolCallDetails.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { TOOLBOX_PLUGIN } from "../plugins/Toolbox.js";
import { Box } from "../../shared/ui/Box.jsx";
import {
  CurrentCharacterRow,
  EndOfChatSection,
  TrainingMRow,
} from "./CharacterSummaryElements.jsx";
import { CharacterSummaryMessages } from "./CharacterSummaryMessages.jsx";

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
  const matchingMessage = (chat?.messages || []).find((message) => message.role === "system");
  const linkedPlugins = useMemo(
    () => chat?.linkedPlugins || matchingMessage?.plugins || [],
    [chat, matchingMessage],
  );
  const userProfilePicURL =
    chat.userProfilePicURL || matchingMessage?.userProfilePicURL || overrideUserAvatar;
  const trainingMessagesCount = useMemo(
    () => (chat?.messages || []).filter((message) => message.type === "training-message").length,
    [chat],
  );
  const toolResponsesByID = useMemo(
    () =>
      new Map(
        (chat.messages || [])
          .flatMap((message) =>
            message.type === "tm_multi_responses"
              ? (message.responses || []).flatMap((response) => response?.messages || [])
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
  const handleArtifactSelect = useCallback((messageID) => {
    setExpandedMessageIDs((previousState) => new Set(previousState).add(messageID));
  }, []);
  const lookupPluginByCallParam = useCallback(
    (call) => {
      const plugins = [
        ...BuiltInPluginCatalog,
        ...linkedPlugins,
        SEARCH_KB_PLUGIN,
        READ_KB_DOCUMENT_PLUGIN,
        ATTACHMENTS_PLUGIN,
        TOOLBOX_PLUGIN,
      ];
      if (call.pluginUUID) {
        const matchingPlugin = plugins.find((plugin) => plugin.uuid === call.pluginUUID);
        if (matchingPlugin) return matchingPlugin;
      }
      if (call.function)
        return plugins.find((plugin) =>
          Array.isArray(plugin.mcpDetails?.tools)
            ? plugin.mcpDetails.tools.some((tool) => tool === call.function.name)
            : plugin.id === call.function.name ||
              getPluginFunctions(plugin).some(
                (pluginFunction) => pluginFunction.openaiSpec?.name === call.function.name,
              ),
        );
    },
    [linkedPlugins],
  );
  const findCharacterByID = useCallback(
    (id) => ({
      id,
    }),
    [],
  );
  const renderAvatar = useCallback(
    (message, iconUrl) => (
      <MessageAvatar
        message={message}
        fallbackCharacter={character}
        fallbackModel={chat.model}
        fallbackAvatarURL={iconUrl || botAvatar}
        findCharacterByID={findCharacterByID}
        userProfilePicURL={userProfilePicURL}
        lookupPluginByCallParam={lookupPluginByCallParam}
      />
    ),
    [
      character,
      chat.model,
      botAvatar,
      findCharacterByID,
      userProfilePicURL,
      lookupPluginByCallParam,
    ],
  );
  return (
    <AttachmentViewerProvider attachmentRegistry={chat.attachmentRegistry}>
      <div>
        {character ? (
          <CurrentCharacterRow data-element-id="current-character">
            <Column align="center" justify="center" gap="4">
              <ResolvedImageAndCharacterAvatar character={character} size="default" />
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
        <CharacterSummaryMessages
          chat={chat}
          showThinkingBlock={showThinkingBlock}
          renderAvatar={renderAvatar}
          lookupPluginByCallParam={lookupPluginByCallParam}
          getModelInfo={getModelInfo}
          collapseArtifacts={collapseArtifacts}
          expandedMessageIDs={expandedMessageIDs}
          character={character}
          hideTrainingMessages={hideTrainingMessages}
          items={linkedPlugins}
          getToolResultMessage={getToolResultMessage}
          handleToolCallClick={handleToolCallClick}
          shouldShowInteractiveHTML={shouldShowInteractiveHTML}
          handleArtifactSelect={handleArtifactSelect}
          showKnowledgeBaseResults={showKnowledgeBaseResults}
          showOpenInCodePen={showOpenInCodePen}
        />
        <EndOfChatSection>
          <Trans id="oGPAOk" /* End of Chat */ />
        </EndOfChatSection>
        <AppDialog
          data-element-id="simple-chat-tool-call-dialog"
          open={toolCall}
          setOpen={setToolCall}
          size="xl"
          position="top"
        >
          {toolCall ? (
            <ToolCallDetails
              toolCall={toolCall}
              lookupPluginByCallParam={lookupPluginByCallParam}
              getToolResultMessage={getToolResultMessage}
            />
          ) : null}
        </AppDialog>
      </div>
    </AttachmentViewerProvider>
  );
}
