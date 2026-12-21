import {
  undefinedBinding14,
  RemoteModelResponseGenerator,
  ModelResponseGenerator,
  undefinedBinding15,
  loadSkillResourceFromLocalBlob,
  undefinedBinding24,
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
  let o = useServerHostConfig(),
    s = useChatRuntimeContext(),
    { getModelInfo, allModels } = InstalledModelsHook(),
    { uploadFileToCurrentUserStorage } = useFileUploader(),
    { getProviderWithSettingsByID } = ProviderSettingsHook(),
    [p] = InstalledPluginsHook(),
    m = (0, ReactBinding.useMemo)(() => o.managed && !o.allowUserAPIKey, [o]),
    h = (0, ReactBinding.useCallback)(
      ({
        chatID,
        plugins = [],
        pluginsUserSettings = {},
        getChatAttachmentRegistry,
        saveChatAttachments,
        getProviderWithSettingsByID: f = getProviderWithSettingsByID,
      } = {}) => {
        let y = (0, undefinedBinding14.f)();
        return m
          ? new RemoteModelResponseGenerator({
              id: y,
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
              id: y,
              getChatAttachmentRegistry,
              saveChatAttachments,
              getSystemPrompt: () => "",
              getModelByID: (o) => getModelInfo(o),
              getProviderWithSettingsByID: (s) =>
                f(s, {
                  chatID: chatID || y,
                }),
              getContextSummarySettings: async () => ({
                enabled: false,
              }),
              getPluginByUUID: (o) =>
                plugins.find((s) => s.uuid === o) ||
                p.find((s) => s.uuid === o && (0, undefinedBinding15.Z)(s)),
              loadSkillResource: loadSkillResourceFromLocalBlob,
              ...(plugins.length
                ? {
                    getPluginByFunctionName: (o) =>
                      plugins.find((s) => s.id === o),
                    getPluginSettingValuesByUUID: (o) =>
                      pluginsUserSettings[o] || {},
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
        p,
        m,
        uploadFileToCurrentUserStorage,
        getProviderWithSettingsByID,
      ],
    ),
    g = (0, ReactBinding.useCallback)(
      async ({ modelID, messages, onGeneratorCreated }) => {
        let u = h();
        onGeneratorCreated?.(u);
        return await u.getFirstResponseMessage({
          model: modelID,
          historyMessages: messages,
        });
      },
      [h],
    );
  return {
    availableModels: (0, ReactBinding.useMemo)(
      () =>
        s.isAdminPanel
          ? [...undefinedBinding24.Q, ...(s.serverOrg?.systemModels || [])]
          : allModels.filter((o) => o.installed),
      [allModels, s],
    ),
    getSimpleCompletion: g,
    createGenerator: h,
  };
};
