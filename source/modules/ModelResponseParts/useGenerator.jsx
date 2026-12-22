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
  let serverHostConfig = useServerHostConfig(),
    chatRuntimeContext = useChatRuntimeContext(),
    { getModelInfo, allModels } = useInstalledModels(),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    { getProviderWithSettingsByID } = useProviders(),
    [items] = useInstalledPlugins(),
    value = useMemo(
      () => serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
      [serverHostConfig],
    ),
    callback = useCallback(
      ({
        chatID,
        plugins = [],
        pluginsUserSettings = {},
        getChatAttachmentRegistry,
        saveChatAttachments,
        getProviderWithSettingsByID:
          getProviderWithSettingsByID2 = getProviderWithSettingsByID,
      } = {}) => {
        let value2 = uuidv4();
        return value
          ? new RemoteModelResponseGenerator({
              id: value2,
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
              id: value2,
              getChatAttachmentRegistry,
              saveChatAttachments,
              getSystemPrompt: () => "",
              getModelByID: (value3) => getModelInfo(value3),
              getProviderWithSettingsByID: (value3) =>
                getProviderWithSettingsByID2(value3, {
                  chatID: chatID || value2,
                }),
              getContextSummarySettings: async () => ({
                enabled: false,
              }),
              getPluginByUUID: (value3) =>
                plugins.find((plugin) => plugin.uuid === value3) ||
                items.find(
                  (item) => item.uuid === value3 && isSkillPlugin(item),
                ),
              loadSkillResource: loadSkillResourceFromLocalBlob,
              ...(plugins.length
                ? {
                    getPluginByFunctionName: (value3) =>
                      plugins.find((plugin) => plugin.id === value3),
                    getPluginSettingValuesByUUID: (value3) =>
                      pluginsUserSettings[value3] || {},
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
        value,
        uploadFileToCurrentUserStorage,
        getProviderWithSettingsByID,
      ],
    ),
    value4 = useCallback(
      async ({ modelID, messages, onGeneratorCreated }) => {
        let callbackResult = callback();
        onGeneratorCreated?.(callbackResult);
        return await callbackResult.getFirstResponseMessage({
          model: modelID,
          historyMessages: messages,
        });
      },
      [callback],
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
    getSimpleCompletion: value4,
    createGenerator: callback,
  };
};
