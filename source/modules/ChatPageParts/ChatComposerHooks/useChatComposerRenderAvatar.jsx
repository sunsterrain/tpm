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
  callback23,
  callback24,
  callback26: getErrorMessage,
  callback27,
  chatController,
  chatID,
  currentFolder,
  enhancedRendering,
  fallbackCharacter,
  fallbackModel,
  findCharacterByID,
  getModelInfo,
  handlePluginClick,
  items5,
  messages,
  onUserProfileClick,
  setFlag10: setFlag,
  setModel,
  trimmed,
  currentUserProfile,
  activeMemorySettings,
  activeBotAvatarURL: fallbackAvatarURL,
  activeModelParameters,
}) {
  const items6 = useMemo(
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
      items6.find((item) =>
        Array.isArray(item.mcpDetails?.tools)
          ? item.mcpDetails.tools.some((tool) => tool === id)
          : item.id === id ||
            getPluginFunctions(item).some(
              (pluginFunction) => pluginFunction.openaiSpec?.name === id,
            ),
      ),
    [items6],
  );
  const lookupPluginByCallParam = useCallback(
    (value6) =>
      value6.pluginUUID
        ? items6.find((item) => item.uuid === value6.pluginUUID)
        : value6.function
          ? items6.find((item) =>
              Array.isArray(item.mcpDetails?.tools)
                ? item.mcpDetails.tools.some(
                    (tool) => tool === value6.function.name,
                  )
                : !!getPluginFunctions(item).some(
                    (pluginFunction) =>
                      pluginFunction.openaiSpec?.name === value6.function.name,
                  ) || item.id === value6.function.name,
            )
          : undefined,
    [items6],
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
        onCharacterAvatarClick={setFlag}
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
      setFlag,
      setModel,
      handlePluginClick,
    ],
  );
  const callback49 = (value6, response) => ({
    ...value6,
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
              return callback49(item, found);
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
          callback23,
          callback24,
          getErrorMessage,
          callback49,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          trimmed,
          currentUserProfile,
          activeMemorySettings,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      currentFolder,
      currentUserProfile,
      callback24,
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
          callback23,
          callback24,
          getErrorMessage,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          currentUserProfile,
          activeMemorySettings,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      currentFolder,
      currentUserProfile,
      callback24,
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
          callback23,
          callback24,
          getErrorMessage,
          chatController,
          chatID,
          currentFolder,
          enhancedRendering,
          fallbackCharacter,
          items5,
          messages,
          currentUserProfile,
          activeMemorySettings,
          activeModelParameters,
        },
        ...args,
      ),
    [
      items5,
      chatController,
      callback23,
      fallbackCharacter,
      activeModelParameters,
      currentFolder,
      currentUserProfile,
      callback24,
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
          callback27,
          chatController,
          messages,
          trimmed,
        },
        ...args,
      ),
    [chatController, callback27, trimmed, messages, persistMessages],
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
    value45: handlePersistMessages,
    value46: handleCombineResponses,
    value47: handleAddModelResponse,
    value48: handleReplyToResponse,
    value49: handleRegenerateResponseReply,
    value50: handleDeleteResponseItem,
    value51: getActiveGenerator,
  };
}
