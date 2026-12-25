import { RemoteModelResponseGenerator } from "./RemoteModelResponseGenerator.js";
import { ModelResponseGenerator } from "./ModelResponseGenerator.js";
import { loadSkillResourceFromLocalBlob } from "./ModelResponse.js";
import { getOrCreateCachedValue } from "../../../services/api/ClientCache.js";
import {
  getBlobAsDataURL,
  getBlobAsFile,
} from "../../../services/storage/ChatStorage.jsx";
import { useInstalledPlugins } from "../../plugins/useInstalledPlugins.js";
import { useProviders } from "../../providers/useProviders.js";
import { useInstalledModels } from "../../models/useInstalledModels.js";
import { useChatRuntimeContext } from "../ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../../../application/ServerHostConfigContext.jsx";
import { useFileUploader } from "./useFileUploader.js";
import { useMemo, useCallback } from "react";
import { runPlugin } from "./runPlugin.js";
import { v4 as uuidv4 } from "uuid";
import { isSkillPlugin } from "../../agents/skills.js";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.js";

export const useGenerator = () => {
  const serverHostConfig = useServerHostConfig();
  const chatRuntimeContext = useChatRuntimeContext();
  const { getModelInfo, allModels } = useInstalledModels();
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const { getProviderWithSettingsByID } = useProviders();
  const [items] = useInstalledPlugins();
  const usesServerKeys = useMemo(
    () => serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
    [serverHostConfig],
  );
  const createGenerator = useCallback(
    ({
      chatID,
      plugins = [],
      pluginsUserSettings = {},
      getChatAttachmentRegistry,
      saveChatAttachments,
      getProviderWithSettingsByID:
        getProviderWithSettingsByID2 = getProviderWithSettingsByID,
    } = {}) => {
      const uuid = uuidv4();
      return usesServerKeys
        ? new RemoteModelResponseGenerator({
            id: uuid,
            getChatAttachmentRegistry,
            saveChatAttachments,
            ...(plugins.length
              ? {
                  getClientPluginSettings: () => pluginsUserSettings,
                  getClientPluginsData: () => plugins,
                }
              : {}),
            blobUploader: {
              uploadFileToCurrentUserStorage,
            },
            blobStorageController: {
              getBlobAsFile: getBlobAsFile,
            },
          })
        : new ModelResponseGenerator({
            id: uuid,
            getChatAttachmentRegistry,
            saveChatAttachments,
            getSystemPrompt: () => "",
            getModelByID: (modelID) => getModelInfo(modelID),
            getProviderWithSettingsByID: (ownProviderID) =>
              getProviderWithSettingsByID2(ownProviderID, {
                chatID: chatID || uuid,
              }),
            getContextSummarySettings: async () => ({
              enabled: false,
            }),
            getPluginByUUID: (pluginUUID) =>
              plugins.find((plugin) => plugin.uuid === pluginUUID) ||
              items.find(
                (item) => item.uuid === pluginUUID && isSkillPlugin(item),
              ),
            loadSkillResource: loadSkillResourceFromLocalBlob,
            ...(plugins.length
              ? {
                  getPluginByFunctionName: (pluginID) =>
                    plugins.find((plugin) => plugin.id === pluginID),
                  getPluginSettingValuesByUUID: (pluginUUID) =>
                    pluginsUserSettings[pluginUUID] || {},
                  pluginRunner: {
                    runPlugin,
                  },
                }
              : {}),
            cacheController: getOrCreateCachedValue,
            blobStorageController: {
              getBlobBase64: getBlobAsDataURL,
            },
          });
    },
    [
      getModelInfo,
      items,
      usesServerKeys,
      uploadFileToCurrentUserStorage,
      getProviderWithSettingsByID,
    ],
  );
  const getSimpleCompletion = useCallback(
    async ({ modelID, messages, onGeneratorCreated }) => {
      const generator = createGenerator();
      onGeneratorCreated?.(generator);
      return await generator.getFirstResponseMessage({
        model: modelID,
        historyMessages: messages,
      });
    },
    [createGenerator],
  );
  return {
    availableModels: useMemo(
      () =>
        chatRuntimeContext.isAdminPanel
          ? [
              ...MODEL_CATALOG,
              ...(chatRuntimeContext.serverOrg?.systemModels || []),
            ]
          : allModels.filter((model) => model.installed),
      [allModels, chatRuntimeContext],
    ),
    getSimpleCompletion,
    createGenerator,
  };
};
