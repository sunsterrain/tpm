import { type ComponentProps, useCallback, useMemo, useState } from "react";

import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { AttachmentViewerProvider } from "../attachments/AttachmentAndImageViewer.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../shared/constants/ApplicationConstants.ts";
import { ATTACHMENTS_PLUGIN } from "../attachments/attachmentsPlugin.ts";
import BuiltInPluginCatalog from "../plugins/catalog/BuiltInPluginCatalog.ts";
import { useInstalledModels } from "../models/useInstalledModels.ts";
import { Trans } from "@lingui/react";
import { MessageAvatar } from "../chat/conversation/MessageAvatar.tsx";
import { ToolCallDetails } from "../chat/conversation/ToolCallDetails.tsx";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { TOOLBOX_PLUGIN } from "../plugins/Toolbox.ts";

import { CharacterSummaryMessages } from "./CharacterSummaryMessages.tsx";
import type { ToolCall, Message } from "../../shared/types";

interface CharacterSummaryProps {
  chat: any;
  overrideUserAvatar?: any;
  botAvatar?: string | boolean;
  shouldShowInteractiveHTML?: boolean;
  collapseArtifacts?: boolean;
  showKnowledgeBaseResults?: boolean;
  showOpenInCodePen?: boolean;
  showThinkingBlock: boolean;
}

export function CharacterSummary({
  chat,
  overrideUserAvatar,
  botAvatar,
  shouldShowInteractiveHTML,
  collapseArtifacts,
  showKnowledgeBaseResults,
  showOpenInCodePen,
  showThinkingBlock,
}: CharacterSummaryProps) {
  const [hideTrainingMessages, setHideTrainingMessages] = useState(true);
  const [toolCall, setToolCall] = useState<ToolCall | boolean | undefined | null>(null);
  const [expandedMessageIDs, setExpandedMessageIDs] = useState(() => new Set());
  const character = chat?.character;
  const { getModelInfo } = useInstalledModels();
  const matchingMessage = (chat?.messages || []).find(
    (message: Message) => message.role === "system",
  );
  const linkedPlugins = useMemo(
    () => chat?.linkedPlugins || matchingMessage?.plugins || [],
    [chat, matchingMessage],
  );
  const userProfilePicURL =
    chat.userProfilePicURL || matchingMessage?.userProfilePicURL || overrideUserAvatar;
  const trainingMessagesCount = useMemo(
    () =>
      (chat?.messages || []).filter((message: Message) => message.type === "training-message")
        .length,
    [chat],
  );
  const toolResponsesByID = useMemo(
    () =>
      new Map(
        (chat.messages || [])
          .flatMap((message: Message) =>
            message.type === "tm_multi_responses"
              ? (message.responses || []).flatMap((response) => response?.messages || [])
              : message,
          )
          .filter((message: Message) => message?.role === "tool" && message.tool_call_id)
          .map((item: any) => [item.tool_call_id, item]),
      ),
    [chat.messages],
  );
  const getToolResultMessage = useCallback(
    (streamedToolCall: ToolCall) => toolResponsesByID.get(streamedToolCall?.id),
    [toolResponsesByID],
  );
  const handleToolCallClick = useCallback(({ toolCall }: { toolCall?: ToolCall }) => {
    setToolCall(toolCall);
  }, []);
  const handleArtifactSelect = useCallback((messageID: string) => {
    setExpandedMessageIDs((previousState) => new Set(previousState).add(messageID));
  }, []);
  const lookupPluginByCallParam = useCallback(
    (call: any) => {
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
            ? plugin.mcpDetails.tools.some((tool: any) => tool === call.function.name)
            : plugin.id === call.function.name ||
              getPluginFunctions(plugin).some(
                (pluginFunction) => pluginFunction.openaiSpec?.name === call.function.name,
              ),
        );
    },
    [linkedPlugins],
  );
  const findCharacterByID = useCallback(
    (id: string) => ({
      id,
    }),
    [],
  );
  const renderAvatar = useCallback(
    (message: boolean | { model: string | null | undefined }, iconUrl: boolean) => (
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
          <div
            className="flex items-center justify-center px-4 mb-8 max-w-md mx-auto"
            data-element-id="current-character"
          >
            <div className="flex flex-col items-center justify-center gap-4">
              <ResolvedImageAndCharacterAvatar character={character} size="default" />
              <div className="text-center">
                <div className="text-lg font-semibold text-balance">{character.title}</div>{" "}
                {character.description ? (
                  <div
                    data-element-id="current-character-description"
                    className="text-slate-600 dark:text-slate-400 text-sm whitespace-pre-line"
                  >
                    {character.description}
                  </div>
                ) : null}
              </div>
            </div>
          </div>
        ) : null}
        {trainingMessagesCount > 0 && hideTrainingMessages ? (
          <TrainingMRow>
            <Trans
              id="{trainingMessagesCount, plural, one {# training message hidden} other {# training messages hidden}}"
              values={{
                trainingMessagesCount,
              }}
            />
            <LinkButton
              data-element-id="simple-chat-show-training-messages-button"
              className="font-semibold"
              onClick={() => setHideTrainingMessages(false)}
            >
              <Trans id="(Show)" />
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
        <div className="py-10 text-center text-xs text-gray-500">
          <Trans id="End of Chat" />
        </div>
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

function TrainingMRow(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center justify-center px-2 mt-8 mb-2 text-gray-500 font-semibold text-sm gap-2"
      {...props}
    />
  );
}
