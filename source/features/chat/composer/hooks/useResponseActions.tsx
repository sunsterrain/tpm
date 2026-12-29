import type { ChatController } from "../../generation/ChatController.ts";
import { useCallback } from "react";
import { MessageAvatar } from "../../conversation/MessageAvatar.tsx";
import { combineResponses } from "../actions/combineResponses.ts";
import { addModelResponse } from "../actions/addModelResponse.ts";
import { replyToResponse } from "../actions/replyToResponse.ts";
import { regenerateResponseReply } from "../actions/regenerateResponseReply.ts";
import { usePluginLookup } from "./usePluginLookup.ts";
import type {
  READ_KB_DOCUMENT_PLUGIN,
  SEARCH_KB_PLUGIN,
} from "../../../../shared/constants/ApplicationConstants.ts";
import type {
  Agent,
  Folder,
  MemorySettings,
  Message,
  Model,
  ModelParameters,
  Plugin,
} from "../../../../shared/types";
import type { MEMORY_PLUGIN } from "../../../agents/MemoryCommandRuntime.ts";
import type { ATTACHMENTS_PLUGIN } from "../../../attachments/attachmentsPlugin.ts";
import type { TOOLBOX_PLUGIN } from "../../../plugins/Toolbox.ts";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface UseResponseActionsOptions {
  allPlugins: Plugin[];
  persistMessages: (nextMessages: (items: any[]) => any[]) => void;
  createResponseGenerator: (...args: any[]) => void;
  getActiveModelParameters: any;
  getErrorMessage: (error: any[]) => void;
  generateMultiResponse: (args: Record<string, any> | any[]) => void;
  chatController: ChatController;
  chatID: string;
  currentFolder: Folder;
  enhancedRendering: boolean;
  fallbackCharacter: Agent;
  fallbackModel: string | Model;
  findCharacterByID: (id: string) => any;
  getModelInfo: (defaultModel: string) => void;
  handlePluginClick: (
    pluginID:
      | Plugin
      | typeof MEMORY_PLUGIN
      | typeof TOOLBOX_PLUGIN
      | typeof SEARCH_KB_PLUGIN
      | typeof READ_KB_DOCUMENT_PLUGIN
      | typeof ATTACHMENTS_PLUGIN
      | undefined,
  ) => void;
  pluginsInUse: (Plugin | undefined)[];
  messages: Message[];
  onUserProfileClick: MouseEventHandler<HTMLButtonElement> | undefined;
  setViewedCharacter: Dispatch<SetStateAction<boolean>>;
  setModelInfoDialogModel: Dispatch<SetStateAction<boolean>>;
  finalizeResponsePrompt: any;
  currentUserProfile: Record<string, any> | undefined;
  activeMemorySettings: MemorySettings | null;
  activeBotAvatarURL: string | undefined;
  activeModelParameters: ModelParameters;
}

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
}: UseResponseActionsOptions) {
  const { toolInfoLookup, lookupPluginByCallParam } = usePluginLookup(allPlugins);
  const renderAvatar = useCallback(
    (message: Message) => (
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
  const applyPrimaryResponse = (
    message: Message,
    response: {
      id: string;
      model: string;
      messages: Message[];
      combined: boolean;
      finalizePrompt: any;
    },
  ) => ({
    ...message,
    role: "assistant",
    primaryResponseID: response.id,
    model: response?.model,
    usage: (response?.messages || []).slice(-1)?.[0]?.usage,
  });
  const choosePrimaryResponse = useCallback(
    ({ messageUUID, responseID }: { messageUUID?: string; responseID?: string }) => {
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
                (response: any) => response.id === responseID,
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
    (...args: any) =>
      (combineResponses as any)(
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
    (...args: any) =>
      (addModelResponse as any)(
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
    (...args: any) =>
      (replyToResponse as any)(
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
    (...args: any) =>
      (regenerateResponseReply as any)(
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
    ({ messageUUID, responseID }: { messageUUID?: string; responseID?: string }) => {
      chatController.deleteResponseItem({
        messageUUID: messageUUID!,
        responseID: responseID!,
      });
    },
    [chatController],
  );
  const getActiveGenerator = useCallback(
    (responseID: string) =>
      chatController
        .getActiveGenerators()
        .find((activeGenerator: any) => activeGenerator.getMetadata()?.responseID === responseID),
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
