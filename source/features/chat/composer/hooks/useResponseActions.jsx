import { useCallback, useMemo } from "react";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.js";
import { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.js";
import { SKILLS_PLUGIN } from "../../../agents/skills.js";
import { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.js";
import BuiltInPluginCatalog from "../../../plugins/catalog/BuiltInPluginCatalog.js";
import { getPluginFunctions } from "../../../../services/storage/ChatStorage.js";
import { MessageAvatar } from "../../conversation/MessageAvatar.jsx";
import { combineResponses } from "../actions/combineResponses.js";
import { addModelResponse } from "../actions/addModelResponse.js";
import { replyToResponse } from "../actions/replyToResponse.js";
import { regenerateResponseReply } from "../actions/regenerateResponseReply.js";
import { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.js";

export function useResponseActions({
  allPlugins,
  persistMessages,
  createResponseGenerator,
  getActiveModelParameters,
  getErrorMessage,
  generateMultiResponse,
  chatController,
  chatID,
  currentFolder,
  enhancedRendering,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  getModelInfo,
  handlePluginClick,
  pluginsInUse,
  messages,
  onUserProfileClick,
  setViewedCharacter,
  setModelInfoDialogModel,
  finalizeResponsePrompt,
  currentUserProfile,
  activeMemorySettings,
  activeBotAvatarURL: fallbackAvatarURL,
  activeModelParameters,
}) {
  const availablePlugins = useMemo(
    () => [
      ...allPlugins,
      SEARCH_KB_PLUGIN,
      READ_KB_DOCUMENT_PLUGIN,
      ATTACHMENTS_PLUGIN,
      TOOLBOX_PLUGIN,
      SKILLS_PLUGIN,
      MEMORY_PLUGIN,
      ...BuiltInPluginCatalog,
    ],
    [allPlugins],
  );
  const toolInfoLookup = useCallback(
    (id) =>
      availablePlugins.find((availablePlugin) =>
        Array.isArray(availablePlugin.mcpDetails?.tools)
          ? availablePlugin.mcpDetails.tools.some((tool) => tool === id)
          : availablePlugin.id === id ||
            getPluginFunctions(availablePlugin).some(
              (pluginFunction) => pluginFunction.openaiSpec?.name === id,
            ),
      ),
    [availablePlugins],
  );
  const lookupPluginByCallParam = useCallback(
    (toolCall) =>
      toolCall.pluginUUID
        ? availablePlugins.find((availablePlugin) => availablePlugin.uuid === toolCall.pluginUUID)
        : toolCall.function
          ? availablePlugins.find((availablePlugin) =>
              Array.isArray(availablePlugin.mcpDetails?.tools)
                ? availablePlugin.mcpDetails.tools.some((tool) => tool === toolCall.function.name)
                : !!getPluginFunctions(availablePlugin).some(
                    (pluginFunction) => pluginFunction.openaiSpec?.name === toolCall.function.name,
                  ) || availablePlugin.id === toolCall.function.name,
            )
          : undefined,
    [availablePlugins],
  );
  const renderAvatar = useCallback(
    (message) => (
      <MessageAvatar
        message={message}
        fallbackCharacter={fallbackCharacter}
        fallbackModel={fallbackModel}
        fallbackAvatarURL={fallbackAvatarURL}
        findCharacterByID={findCharacterByID}
        getModelInfo={getModelInfo}
        userProfilePicURL={currentUserProfile?.picURL}
        lookupPluginByCallParam={lookupPluginByCallParam}
        onUserProfileClick={onUserProfileClick}
        onCharacterAvatarClick={setViewedCharacter}
        onBotAvatarClick={setModelInfoDialogModel}
        onPluginClick={handlePluginClick}
      />
    ),
    [
      fallbackCharacter,
      fallbackModel,
      fallbackAvatarURL,
      findCharacterByID,
      getModelInfo,
      currentUserProfile?.picURL,
      lookupPluginByCallParam,
      onUserProfileClick,
      setViewedCharacter,
      setModelInfoDialogModel,
      handlePluginClick,
    ],
  );
  const applyPrimaryResponse = (message, response) => ({
    ...message,
    role: "assistant",
    primaryResponseID: response.id,
    model: response?.model,
    usage: (response?.messages || []).slice(-1)?.[0]?.usage,
  });
  const choosePrimaryResponse = useCallback(
    ({ messageUUID, responseID }) => {
      persistMessages((items) =>
        items.map((item) => {
          if (item.uuid === messageUUID) {
            if (!responseID)
              return {
                ...item,
                primaryResponseID: null,
              };
            else {
              const matchingResponse = item.responses.find(
                (response) => response.id === responseID,
              );
              return applyPrimaryResponse(item, matchingResponse);
            }
          }
          return item;
        }),
      );
    },
    [persistMessages],
  );
  const handleCombineResponses = useCallback(
    (...args) =>
      combineResponses(
        {
          persistMessages,
          createResponseGenerator,
          getActiveModelParameters,
          getErrorMessage,
          applyPrimaryResponse,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          pluginsInUse,
          messages,
          finalizeResponsePrompt,
          currentUserProfile,
          activeMemorySettings,
        },
        ...args,
      ),
    [
      pluginsInUse,
      chatController,
      createResponseGenerator,
      fallbackCharacter,
      currentFolder,
      currentUserProfile,
      getActiveModelParameters,
      getErrorMessage,
      finalizeResponsePrompt,
      chatID,
      messages,
      persistMessages,
      activeMemorySettings,
      enhancedRendering,
    ],
  );
  const handleAddModelResponse = useCallback(
    (...args) =>
      addModelResponse(
        {
          persistMessages,
          createResponseGenerator,
          getActiveModelParameters,
          getErrorMessage,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          pluginsInUse,
          messages,
          currentUserProfile,
          activeMemorySettings,
        },
        ...args,
      ),
    [
      pluginsInUse,
      chatController,
      createResponseGenerator,
      fallbackCharacter,
      currentFolder,
      currentUserProfile,
      getActiveModelParameters,
      getErrorMessage,
      chatID,
      messages,
      persistMessages,
      activeMemorySettings,
      enhancedRendering,
    ],
  );
  const handleReplyToResponse = useCallback(
    (...args) =>
      replyToResponse(
        {
          persistMessages,
          createResponseGenerator,
          getActiveModelParameters,
          getErrorMessage,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          pluginsInUse,
          messages,
          currentUserProfile,
          activeMemorySettings,
          activeModelParameters,
        },
        ...args,
      ),
    [
      pluginsInUse,
      chatController,
      createResponseGenerator,
      fallbackCharacter,
      activeModelParameters,
      currentFolder,
      currentUserProfile,
      getActiveModelParameters,
      getErrorMessage,
      chatID,
      messages,
      persistMessages,
      activeMemorySettings,
      enhancedRendering,
    ],
  );
  const handleRegenerateResponseReply = useCallback(
    (...args) =>
      regenerateResponseReply(
        {
          persistMessages,
          generateMultiResponse,
          chatController,
          messages,
          finalizeResponsePrompt,
        },
        ...args,
      ),
    [chatController, generateMultiResponse, finalizeResponsePrompt, messages, persistMessages],
  );
  const handleDeleteResponseItem = useCallback(
    ({ messageUUID, responseID }) => {
      chatController.deleteResponseItem({
        messageUUID,
        responseID,
      });
    },
    [chatController],
  );
  const getActiveGenerator = useCallback(
    (responseID) =>
      chatController
        .getActiveGenerators()
        .find((activeGenerator) => activeGenerator.getMetadata()?.responseID === responseID),
    [chatController],
  );
  return {
    lookupPluginByCallParam,
    renderAvatar,
    toolInfoLookup,
    choosePrimaryResponse,
    combineResponses: handleCombineResponses,
    addModelResponse: handleAddModelResponse,
    replyToResponse: handleReplyToResponse,
    regenerateResponseReply: handleRegenerateResponseReply,
    removeResponseItem: handleDeleteResponseItem,
    getActiveGenerator,
  };
}
