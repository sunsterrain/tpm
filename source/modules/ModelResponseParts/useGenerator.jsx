import {
  UuidUtilitiesApiBinding4,
  RemoteModelResponseGenerator,
  ModelResponseGenerator,
  ChatUtilitiesSection1Binding3,
  loadSkillResourceFromLocalBlob,
  ProviderCatalogApiBinding3,
} from "../ModelResponse.jsx";
import { handleCacheKeyCacheGroup2 } from "../state/ClientCache.jsx";
import {
  getBlobAsFile as ChatStorage_A,
  getBlobAsDataURL,
} from "../ChatStorage.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useFileUploader } from "./useFileUploader.jsx";
import * as ReactBinding from "react";
import { runPlugin } from "./runPlugin.jsx";
export const useGenerator = () => {
  let serverHostConfig = useServerHostConfig(),
    chatRuntimeContext = useChatRuntimeContext(),
    { getModelInfo, allModels } = InstalledModelsHook(),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    { getProviderWithSettingsByID } = ProviderSettingsHook(),
    [items] = InstalledPluginsHook(),
    value = (0, ReactBinding.useMemo)(
      () => serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
      [serverHostConfig],
    ),
    callback = (0, ReactBinding.useCallback)(
      ({
        chatID,
        plugins = [],
        pluginsUserSettings = {},
        getChatAttachmentRegistry,
        saveChatAttachments,
        getProviderWithSettingsByID:
          getProviderWithSettingsByID2 = getProviderWithSettingsByID,
      } = {}) => {
        let value2 = (0, UuidUtilitiesApiBinding4.f)();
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
                  (item) =>
                    item.uuid === value3 &&
                    (0, ChatUtilitiesSection1Binding3.Z)(item),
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
              cacheController: handleCacheKeyCacheGroup2,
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
    value4 = (0, ReactBinding.useCallback)(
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
    availableModels: (0, ReactBinding.useMemo)(
      () =>
        chatRuntimeContext.isAdminPanel
          ? [
              ...ProviderCatalogApiBinding3.Q,
              ...(chatRuntimeContext.serverOrg?.systemModels || []),
            ]
          : allModels.filter((allModel) => allModel.installed),
      [allModels, chatRuntimeContext],
    ),
    getSimpleCompletion: value4,
    createGenerator: callback,
  };
};
