import { undefinedBinding14, RemoteModelResponseGenerator, ModelResponseGenerator, undefinedBinding15, loadSkillResourceFromLocalBlob, undefinedBinding24 } from "../ModelResponse.jsx";
import { handleCacheKeyCacheGroup2 } from "../state/ClientCache.jsx";
import { A as ChatStorage_A, v as ChatStorage_v } from "../ChatStorage.jsx";
import { InstalledPluginsHook_f } from "../plugins/InstalledPluginsHook.jsx";
import { ProviderSettingsHook_f } from "../providers/ProviderSettingsHook.jsx";
import { InstalledModelsHook_f } from "../providers/InstalledModelsHook.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { ServerHostConfigContext_H } from "../state/ServerHostConfigContext.jsx";
import { useFileUploader } from "./useFileUploader.jsx";
import * as ReactBinding from "react";
import { runPlugin } from "./runPlugin.jsx";
export const useGenerator = () => {
  let o = ServerHostConfigContext_H(),
    s = ChatRuntimeContext_s(),
    {
      getModelInfo,
      allModels
    } = InstalledModelsHook_f(),
    {
      uploadFileToCurrentUserStorage
    } = useFileUploader(),
    {
      getProviderWithSettingsByID
    } = ProviderSettingsHook_f(),
    [p] = InstalledPluginsHook_f(),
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
          getBlobAsFile: ChatStorage_A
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
        cacheController: handleCacheKeyCacheGroup2,
        blobStorageController: {
          getBlobBase64: ChatStorage_v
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
