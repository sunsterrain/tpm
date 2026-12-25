import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../../services/api/serverHostConfig.js";
import { useCallback, useMemo } from "react";
import { providers } from "../models/providers.js";
import {
  SETAPP_PROVIDER,
  CUSTOM_PROVIDER,
  getDefaultProviderSettings,
  resolveProviderEndpoints,
} from "./ProviderCatalog.js";
import { decryptPayload } from "../../shared/utils/encryption.js";
import { useProviderSettings } from "./providerPreferences.js";
import { useUserProfiles } from "../account/accountPreferences.js";

function decryptStoredValue(storedValue, encryptionKey) {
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
  const allProviders = useMemo(() => {
    const isFullyManaged = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
    const allowsOwnKeys = serverHostConfig.managed && serverHostConfig.allowUserAPIKey;
    return [
      ...providers.map((provider) => ({
        ...provider,
        settingDefinitions: isFullyManaged ? [] : provider.settingDefinitions || [],
        system: true,
      })),
      ...(isFullyManaged ? [] : allowsOwnKeys ? [SETAPP_PROVIDER] : []).map((item) => ({
        ...item,
        system: true,
      })),
      CUSTOM_PROVIDER,
    ];
  }, [serverHostConfig]);
  const providersByID = useMemo(
    () => Object.fromEntries(allProviders.map((provider) => [provider.id, provider])),
    [allProviders],
  );
  const getProviderSettings2Entry = useCallback(
    (providerID) => {
      const settingDefinitions = providersByID[providerID]?.settingDefinitions || [];
      const providerSettings = userProfiles?.find?.(
        (userProfile) => userProfile.isCurrent,
      )?.providerSettings;
      const providerSettings2Entry = providerSettings?.[providerID] || {};
      return providerSettings &&
        settingDefinitions.every(
          (settingDefinition) =>
            !settingDefinition.required || !!providerSettings2Entry[settingDefinition.name],
        )
        ? providerSettings2Entry
        : {};
    },
    [providersByID, userProfiles],
  );
  const isProviderOverriddenByProfile = useCallback(
    (providerID) => Object.keys(getProviderSettings2Entry(providerID)).length > 0,
    [getProviderSettings2Entry],
  );
  const getProviderSettingsByID = useCallback(
    (providerID) => {
      const provider = providersByID[providerID];
      const settingDefinitions = provider?.settingDefinitions || [];
      const providerSetting = providerSettings[providerID] || {};
      const providerSettings2Entry = getProviderSettings2Entry(providerID);
      const hasProviderSettings = Object.keys(providerSettings2Entry).length > 0;
      const hasMatchingSettingDefinition = settingDefinitions.some(
        (settingDefinition) =>
          settingDefinition.name === "useTypingMindProxy" &&
          settingDefinition.defaultValue !== true,
      );
      const { useTypingMindProxy, ...rest } = providerSetting;
      const settingsValues = Object.fromEntries(
        Object.entries({
          ...(hasProviderSettings && hasMatchingSettingDefinition ? rest : providerSetting),
          ...providerSettings2Entry,
        }).map(([key, text]) =>
          text &&
          typeof text == "string" &&
          settingDefinitions.some(
            (settingDefinition) =>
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
    [providerSettings, providersByID, decryptPassword, getProviderSettings2Entry],
  );
  const getProviderByID = useCallback((providerID) => providersByID[providerID], [providersByID]);
  const getProviderWithSettingsByID = useCallback(
    (providerID, settingOverrides = {}) => {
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
    (providerID) => {
      const provider = providersByID[providerID];
      if (!provider) return false;
      const settingDefinitions = provider.settingDefinitions || [];
      const providerSettingsByID = getProviderSettingsByID(providerID);
      return settingDefinitions.every(
        (settingDefinition) =>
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
    setProviderSettings((previousProviderSettings = {}) => {
      const result = {
        ...previousProviderSettings,
      };
      allProviders.forEach((provider) => {
        const options = {
          ...(previousProviderSettings[provider.id] || {}),
        };
        const settingNames = (provider.settingDefinitions || [])
          .filter((settingDefinition) => settingDefinition.type === "password")
          .map((settingDefinition) => settingDefinition.name);
        if (settingNames.length) {
          settingNames.forEach((settingName) => {
            options[settingName] = "";
          });
          result[provider.id] = options;
        }
      });
      return result;
    });
    setUserProfiles((previousUserProfiles) =>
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
