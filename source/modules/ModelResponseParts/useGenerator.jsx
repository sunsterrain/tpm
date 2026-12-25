import {
  RemoteModelResponseGenerator,
  ModelResponseGenerator,
  loadSkillResourceFromLocalBlob,
} from "../ModelResponse.jsx";
import { getOrCreateCachedValue } from "../state/ClientCache.jsx";
import {
  getBlobAsFile as ChatStorage_A,
  getBlobAsDataURL,
} from "../ChatStorage.jsx";
import { useInstalledPlugins } from "../plugins/InstalledPluginsHook.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useFileUploader } from "./useFileUploader.jsx";
import { useMemo, useCallback } from "react";
import { runPlugin } from "./runPlugin.jsx";
import { v4 as uuidv4 } from "uuid";
import { isSkillPlugin } from "../ChatUtilitiesParts/helpers/buildSkillCatalogueEntry.jsx";
import { MODEL_CATALOG } from "../ProviderCatalog.jsx";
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
              getBlobAsFile: ChatStorage_A,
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
          : allModels.filter((allModel) => allModel.installed),
      [allModels, chatRuntimeContext],
    ),
    getSimpleCompletion,
    createGenerator,
  };
};
