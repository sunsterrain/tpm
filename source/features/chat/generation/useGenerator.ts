import type { Message, Plugin } from "../../../shared/types";
import { RemoteModelResponseGenerator } from "./RemoteModelResponseGenerator.ts";
import { ModelResponseGenerator } from "./ModelResponseGenerator.ts";
import { loadSkillResourceFromLocalBlob } from "./ModelResponse.ts";
import { getOrCreateCachedValue } from "../../../services/api/ClientCache.ts";
import { getBlobAsDataURL, getBlobAsFile } from "../../../services/storage/ChatStorage.ts";
import { useInstalledPlugins } from "../../plugins/useInstalledPlugins.ts";
import { useProviders } from "../../providers/useProviders.ts";
import { useInstalledModels } from "../../models/useInstalledModels.ts";
import { useChatRuntimeContext } from "../ChatRuntimeContext.tsx";
import { useServerHostConfig } from "../../../services/api/serverHostConfig.ts";
import { useFileUploader } from "./useFileUploader.ts";
import { useMemo, useCallback } from "react";
import { runPlugin } from "./runPlugin.ts";
import { v4 as uuidv4 } from "uuid";
import { isSkillPlugin } from "../../agents/skills.ts";
import { MODEL_CATALOG } from "../../providers/providerCatalogConstants.ts";

export const useGenerator = () => {
  const serverHostConfig = useServerHostConfig();
  const chatRuntimeContext = useChatRuntimeContext();
  const { getModelInfo, allModels } = useInstalledModels();
  const { uploadFileToCurrentUserStorage } = useFileUploader();
  const { getProviderWithSettingsByID } = useProviders();
  const [items] = useInstalledPlugins();
  const usesServerKeys = useMemo(
    () => serverHostConfig!.managed && !serverHostConfig!.allowUserAPIKey,
    [serverHostConfig],
  );
  const createGenerator = useCallback(
    ({
      chatID,
      plugins = [],
      pluginsUserSettings = {},
      getChatAttachmentRegistry,
      saveChatAttachments,
      getProviderWithSettingsByID: lookUpProvider = getProviderWithSettingsByID,
    }: {
      chatID?: string;
      plugins?: Plugin[];
      pluginsUserSettings?: Record<string, any>;
      getChatAttachmentRegistry?: () => any;
      saveChatAttachments?: (...args: any[]) => any;
      getProviderWithSettingsByID?: (
        providerID: string,
        settingOverrides: { chatID: string },
      ) => void;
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
              getBlobAsFile,
            },
          })
        : new ModelResponseGenerator({
            id: uuid,
            getChatAttachmentRegistry,
            saveChatAttachments,
            getSystemPrompt: () => "",
            getModelByID: (modelID: string) => getModelInfo(modelID),
            getProviderWithSettingsByID: (ownProviderID: string) =>
              lookUpProvider(ownProviderID, {
                chatID: chatID || uuid,
              }),
            getContextSummarySettings: async () => ({
              enabled: false,
            }),
            getPluginByUUID: (pluginUUID: string) =>
              plugins.find((plugin) => plugin.uuid === pluginUUID) ||
              items!.find((item) => item.uuid === pluginUUID && isSkillPlugin(item)),
            loadSkillResource: loadSkillResourceFromLocalBlob,
            ...(plugins.length
              ? {
                  getPluginByFunctionName: (pluginID: string) =>
                    plugins.find((plugin) => plugin.id === pluginID),
                  getPluginSettingValuesByUUID: (pluginUUID: string) =>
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
    async ({
      modelID,
      messages,
      onGeneratorCreated,
    }: {
      modelID: string;
      messages: Message[];
      onGeneratorCreated: (...args: any[]) => any;
    }) => {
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
          ? [...MODEL_CATALOG, ...(chatRuntimeContext.serverOrg?.systemModels || [])]
          : allModels.filter((model) => model.installed),
      [allModels, chatRuntimeContext],
    ),
    getSimpleCompletion,
    createGenerator,
  };
};
