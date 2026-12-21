import { ServerHostConfigContextApiBinding, ChatRuntimeContextApiBinding, InstalledModelsHookApiBinding, ProviderSettingsHookApiBinding, InstalledPluginsHookApiBinding, undefinedBinding14, RemoteModelResponseGenerator, ChatStorageSection8Binding, ModelResponseGenerator, undefinedBinding15, loadSkillResourceFromLocalBlob, ClientCacheApiBinding, undefinedBinding24 } from "../ModelResponse.jsx";
import { useFileUploader } from "./useFileUploader.jsx";
import * as ReactBinding from "react";
import { runPlugin } from "./runPlugin.jsx";
export const useGenerator = () => {
  let o = (0, ServerHostConfigContextApiBinding.H)(),
    s = (0, ChatRuntimeContextApiBinding.s)(),
    {
      getModelInfo,
      allModels
    } = (0, InstalledModelsHookApiBinding.f)(),
    {
      uploadFileToCurrentUserStorage
    } = useFileUploader(),
    {
      getProviderWithSettingsByID
    } = (0, ProviderSettingsHookApiBinding.f)(),
    [p] = (0, InstalledPluginsHookApiBinding.f)(),
    m = (0, ReactBinding.useMemo)(() => o.managed && !o.allowUserAPIKey, [o]),
    h = (0, ReactBinding.useCallback)(({
      chatID,
      plugins = [],
      pluginsUserSettings = {},
      getChatAttachmentRegistry,
      saveChatAttachments,
      getProviderWithSettingsByID: f = getProviderWithSettingsByID
    } = {}) => {
      let y = (0, undefinedBinding14.f)();
      return m ? new RemoteModelResponseGenerator({
        id: y,
        getChatAttachmentRegistry,
        saveChatAttachments,
        ...(plugins.length ? {
          getClientPluginSettings: () => pluginsUserSettings,
          getClientPluginsData: () => plugins
        } : {}),
        blobUploader: {
          uploadFileToCurrentUserStorage
        },
        blobStorageController: {
          getBlobAsFile: ChatStorageSection8Binding.A
        }
      }) : new ModelResponseGenerator({
        id: y,
        getChatAttachmentRegistry,
        saveChatAttachments,
        getSystemPrompt: () => "",
        getModelByID: o => getModelInfo(o),
        getProviderWithSettingsByID: s => f(s, {
          chatID: chatID || y
        }),
        getContextSummarySettings: async () => ({
          enabled: false
        }),
        getPluginByUUID: o => plugins.find(s => s.uuid === o) || p.find(s => s.uuid === o && (0, undefinedBinding15.Z)(s)),
        loadSkillResource: loadSkillResourceFromLocalBlob,
        ...(plugins.length ? {
          getPluginByFunctionName: o => plugins.find(s => s.id === o),
          getPluginSettingValuesByUUID: o => pluginsUserSettings[o] || {},
          pluginRunner: {
            runPlugin
          }
        } : {}),
        cacheController: ClientCacheApiBinding.U,
        blobStorageController: {
          getBlobBase64: ChatStorageSection8Binding.v
        }
      });
    }, [getModelInfo, p, m, uploadFileToCurrentUserStorage, getProviderWithSettingsByID]),
    g = (0, ReactBinding.useCallback)(async ({
      modelID,
      messages,
      onGeneratorCreated
    }) => {
      let u = h();
      return onGeneratorCreated?.(u), await u.getFirstResponseMessage({
        model: modelID,
        historyMessages: messages
      });
    }, [h]);
  return {
    availableModels: (0, ReactBinding.useMemo)(() => s.isAdminPanel ? [...undefinedBinding24.Q, ...(s.serverOrg?.systemModels || [])] : allModels.filter(o => o.installed), [allModels, s]),
    getSimpleCompletion: g,
    createGenerator: h
  };
};
