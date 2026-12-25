import { useCallback, useMemo } from "react";
import {
  SEARCH_KB_PLUGIN,
  READ_KB_DOCUMENT_PLUGIN,
  ATTACHMENTS_PLUGIN,
} from "../../state/ApplicationConstants.jsx";
import "../../ChatPage.jsx";
import { SKILLS_PLUGIN } from "../../ChatUtilities.jsx";
import { MEMORY_PLUGIN } from "../../agents/MemoryCommandRuntime.jsx";
import BuiltInPluginCatalog from "../../data/BuiltInPluginCatalog.jsx";
import { getPluginFunctions } from "../../ChatStorage.jsx";
import { MessageUserAvatarButton } from "../MessageUserAvatarButton.jsx";
import { combineResponses } from "../ChatComposerHandlers/combineResponses.jsx";
import { addModelResponse } from "../ChatComposerHandlers/addModelResponse.jsx";
import { replyToResponse } from "../ChatComposerHandlers/replyToResponse.jsx";
import { regenerateResponseReply } from "../ChatComposerHandlers/regenerateResponseReply.jsx";
import { TOOLBOX_PLUGIN } from "../../Toolbox.jsx";
export function useChatComposerRenderAvatar({
  allPlugins,
  persistMessages,
  createResponseGenerator,
  readActiveModelParameters,
  describeError: getErrorMessage,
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
  setModel,
  trimmed,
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
        ? availablePlugins.find(
            (availablePlugin) => availablePlugin.uuid === toolCall.pluginUUID,
          )
        : toolCall.function
          ? availablePlugins.find((availablePlugin) =>
              Array.isArray(availablePlugin.mcpDetails?.tools)
                ? availablePlugin.mcpDetails.tools.some(
                    (tool) => tool === toolCall.function.name,
                  )
                : !!getPluginFunctions(availablePlugin).some(
                    (pluginFunction) =>
                      pluginFunction.openaiSpec?.name ===
                      toolCall.function.name,
                  ) || availablePlugin.id === toolCall.function.name,
            )
          : undefined,
    [availablePlugins],
  );
  const renderAvatar = useCallback(
    (message) => (
      <MessageUserAvatarButton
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
        onBotAvatarClick={setModel}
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
      setModel,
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
  const handlePersistMessages = useCallback(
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
              const found = item.responses.find(
                (response) => response.id === responseID,
              );
              return applyPrimaryResponse(item, found);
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
          readActiveModelParameters,
          getErrorMessage,
          applyPrimaryResponse,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          pluginsInUse,
          messages,
          trimmed,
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
      readActiveModelParameters,
      getErrorMessage,
      trimmed,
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
          readActiveModelParameters,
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
      readActiveModelParameters,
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
          readActiveModelParameters,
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
      readActiveModelParameters,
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
          trimmed,
        },
        ...args,
      ),
    [chatController, generateMultiResponse, trimmed, messages, persistMessages],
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
        .find(
          (activeGenerator) =>
            activeGenerator.getMetadata()?.responseID === responseID,
        ),
    [chatController],
  );
  return {
    lookupPluginByCallParam,
    renderAvatar,
    toolInfoLookup,
    choosePrimaryResponse: handlePersistMessages,
    combineResponses: handleCombineResponses,
    addModelResponse: handleAddModelResponse,
    replyToResponse: handleReplyToResponse,
    regenerateResponseReply: handleRegenerateResponseReply,
    removeResponseItem: handleDeleteResponseItem,
    getActiveGenerator: getActiveGenerator,
  };
}
