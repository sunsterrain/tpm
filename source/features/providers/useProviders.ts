import type { PluginSettingDefinition, Provider } from "../../shared/types";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { useCallback, useMemo } from "react";
import { providers } from "../models/providers.ts";
import {
  SETAPP_PROVIDER,
  CUSTOM_PROVIDER,
  getDefaultProviderSettings,
  resolveProviderEndpoints,
} from "./ProviderCatalog.ts";
import { decryptPayload } from "../../shared/utils/encryption.ts";
import { useProviderSettings } from "./providerPreferences.ts";
import { useUserProfiles } from "../account/accountPreferences.ts";

function decryptStoredValue(storedValue: string, encryptionKey: string) {
  if (!storedValue.startsWith("encrypted-") || !encryptionKey) return storedValue;
  try {
    return decryptPayload(storedValue, encryptionKey);
  } catch (error) {
    return null;
  }
}

export const useProviders = () => {
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const serverHostConfig = useServerHostConfig();
  const decryptPassword = chatRuntimeContext.decryptPassword;
  const allProviders = useMemo((): Provider[] => {
    const isFullyManaged = serverHostConfig!.managed && !serverHostConfig!.allowUserAPIKey;
    const allowsOwnKeys = serverHostConfig!.managed && serverHostConfig!.allowUserAPIKey;
    return [
      ...providers.map((provider) => ({
        ...provider,
        settingDefinitions: isFullyManaged ? [] : provider.settingDefinitions || [],
        system: true,
      })),
      ...(allowsOwnKeys
        ? [
            {
              ...SETAPP_PROVIDER,
              system: true,
            },
          ]
        : []),
      CUSTOM_PROVIDER,
    ] as Provider[];
  }, [serverHostConfig]);
  const providersByID = useMemo<Record<string, Provider>>(
    () => Object.fromEntries(allProviders.map((provider) => [provider.id, provider])),
    [allProviders],
  );
  const getProfileProviderSettings = useCallback(
    (providerID: string) => {
      const settingDefinitions = providersByID[providerID]?.settingDefinitions || [];
      const providerSettings = userProfiles?.find?.(
        (userProfile) => userProfile.isCurrent,
      )?.providerSettings;
      const profileSettings = providerSettings?.[providerID] || {};
      return providerSettings &&
        settingDefinitions.every(
          (settingDefinition: PluginSettingDefinition) =>
            !settingDefinition.required || !!profileSettings[settingDefinition.name],
        )
        ? profileSettings
        : {};
    },
    [providersByID, userProfiles],
  );
  const isProviderOverriddenByProfile = useCallback(
    (providerID: string) => Object.keys(getProfileProviderSettings(providerID)).length > 0,
    [getProfileProviderSettings],
  );
  const getProviderSettingsByID = useCallback(
    (providerID: string) => {
      const provider = providersByID[providerID];
      const settingDefinitions = provider?.settingDefinitions || [];
      const providerSetting = providerSettings[providerID] || {};
      const profileSettings = getProfileProviderSettings(providerID);
      const hasProviderSettings = Object.keys(profileSettings).length > 0;
      const hasMatchingSettingDefinition = settingDefinitions.some(
        (settingDefinition: PluginSettingDefinition) =>
          settingDefinition.name === "useTypingMindProxy" &&
          settingDefinition.defaultValue !== true,
      );
      const { useTypingMindProxy, ...rest } = providerSetting;
      const settingsValues = Object.fromEntries(
        Object.entries({
          ...(hasProviderSettings && hasMatchingSettingDefinition ? rest : providerSetting),
          ...profileSettings,
        }).map(([key, text]) =>
          text &&
          typeof text == "string" &&
          settingDefinitions.some(
            (settingDefinition: PluginSettingDefinition) =>
              settingDefinition.name === key && settingDefinition.type === "password",
          )
            ? [key, decryptStoredValue(text, decryptPassword)]
            : [key, text],
        ),
      );
      return getDefaultProviderSettings({
        settingDefinitions,
        settingsValues,
      });
    },
    [providerSettings, providersByID, decryptPassword, getProfileProviderSettings],
  );
  const getProviderByID = useCallback(
    (providerID: string) => providersByID[providerID],
    [providersByID],
  );
  const getProviderWithSettingsByID = useCallback(
    (providerID: string, settingOverrides: Record<string, any> = {}) => {
      const providerInfo = getProviderByID(providerID);
      if (!providerInfo) return null;
      const providerSettingsByID = getProviderSettingsByID(providerID);
      return resolveProviderEndpoints({
        providerInfo,
        settingValues: {
          ...providerSettingsByID,
          ...settingOverrides,
        },
      });
    },
    [getProviderByID, getProviderSettingsByID],
  );
  const checkProviderConfigured = useCallback(
    (providerID: string) => {
      const provider = providersByID[providerID];
      if (!provider) return false;
      const settingDefinitions = provider.settingDefinitions || [];
      const providerSettingsByID = getProviderSettingsByID(providerID);
      return settingDefinitions.every(
        (settingDefinition: PluginSettingDefinition) =>
          !settingDefinition.required || !!providerSettingsByID[settingDefinition.name],
      );
    },
    [getProviderSettingsByID, providersByID],
  );
  const hasValidActiveProvider = useMemo(
    () =>
      allProviders.some(
        (provider) => provider.id !== CUSTOM_PROVIDER.id && checkProviderConfigured(provider.id),
      ),
    [checkProviderConfigured, allProviders],
  );
  const resetPasswordSettings = useCallback(() => {
    setProviderSettings((previousProviderSettings: Record<string, any> = {}) => {
      const result = {
        ...previousProviderSettings,
      };
      allProviders.forEach((provider) => {
        const updatedSettings = {
          ...(previousProviderSettings[provider.id] || {}),
        };
        const settingNames = (provider.settingDefinitions || [])
          .filter(
            (settingDefinition: PluginSettingDefinition) => settingDefinition.type === "password",
          )
          .map((settingDefinition: PluginSettingDefinition) => settingDefinition.name);
        if (settingNames.length) {
          settingNames.forEach((settingName: string) => {
            updatedSettings[settingName] = "";
          });
          result[provider.id] = updatedSettings;
        }
      });
      return result;
    });
    setUserProfiles((previousUserProfiles: any[]) =>
      previousUserProfiles.map((previousUserProfile) => ({
        ...previousUserProfile,
        providerSettings: null,
      })),
    );
  }, [allProviders, setProviderSettings, setUserProfiles]);
  return {
    providers: allProviders,
    getProviderInfoByID: getProviderByID,
    getProviderSettingsByID,
    checkProviderConfigured,
    hasValidActiveProvider,
    resetPasswordSettings,
    getProviderWithSettingsByID,
    isProviderOverriddenByProfile,
  };
};
