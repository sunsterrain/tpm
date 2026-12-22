import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { useCallback, useMemo } from "react";
import {
  providers,
  SETAPP_PROVIDER,
  CUSTOM_PROVIDER,
  getDefaultProviderSettings,
  resolveProviderEndpoints,
} from "../ProviderCatalog.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { decryptPayload } from "../ChatUtilities.jsx";
const useUserProfiles = createPersistedState("useUserProfiles");
const useProviderSettings = createPersistedState("useProviderSettings");
const useProviders = () => {
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const serverHostConfig = useServerHostConfig();
  const decryptPassword = chatRuntimeContext.decryptPassword;
  const providers2 = useMemo(() => {
    const managed =
      serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
    const managed2 =
      serverHostConfig.managed && serverHostConfig.allowUserAPIKey;
    return [
      ...providers.map((provider) => ({
        ...provider,
        settingDefinitions: managed ? [] : provider.settingDefinitions || [],
        system: true,
      })),
      ...(managed ? [] : managed2 ? [SETAPP_PROVIDER] : []).map((item) => ({
        ...item,
        system: true,
      })),
      CUSTOM_PROVIDER,
    ];
  }, [serverHostConfig]);
  const value = useMemo(
    () =>
      Object.fromEntries(providers2.map((provider) => [provider.id, provider])),
    [providers2],
  );
  const getProviderSettings2Entry = useCallback(
    (providerID) => {
      const settingDefinitions = value[providerID]?.settingDefinitions || [];
      const providerSettings = userProfiles?.find?.(
        (userProfile) => userProfile.isCurrent,
      )?.providerSettings;
      const providerSettings2Entry = providerSettings?.[providerID] || {};
      return providerSettings &&
        settingDefinitions.every(
          (settingDefinition) =>
            !settingDefinition.required ||
            !!providerSettings2Entry[settingDefinition.name],
        )
        ? providerSettings2Entry
        : {};
    },
    [value, userProfiles],
  );
  const isProviderOverriddenByProfile = useCallback(
    (value2) => Object.keys(getProviderSettings2Entry(value2)).length > 0,
    [getProviderSettings2Entry],
  );
  const getProviderSettingsByID = useCallback(
    (providerID) => {
      const valueEntry = value[providerID];
      const settingDefinitions = valueEntry?.settingDefinitions || [];
      const providerSetting = providerSettings[providerID] || {};
      const providerSettings2Entry = getProviderSettings2Entry(providerID);
      const matches = Object.keys(providerSettings2Entry).length > 0;
      const hasMatchingSettingDefinition = settingDefinitions.some(
        (settingDefinition) =>
          settingDefinition.name === "useTypingMindProxy" &&
          settingDefinition.defaultValue !== true,
      );
      const { useTypingMindProxy, ...rest } = providerSetting;
      const settingsValues = Object.fromEntries(
        Object.entries({
          ...(matches && hasMatchingSettingDefinition ? rest : providerSetting),
          ...providerSettings2Entry,
        }).map(([key, text]) =>
          text &&
          typeof text == "string" &&
          settingDefinitions.some(
            (settingDefinition) =>
              settingDefinition.name === key &&
              settingDefinition.type === "password",
          )
            ? [
                key,
                ((text2, value8) => {
                  if (!text2.startsWith("encrypted-") || !value8) return text2;
                  try {
                    return decryptPayload(text2, value8);
                  } catch (error) {
                    return null;
                  }
                })(text, decryptPassword),
              ]
            : [key, text],
        ),
      );
      return getDefaultProviderSettings({
        settingDefinitions,
        settingsValues,
      });
    },
    [providerSettings, value, decryptPassword, getProviderSettings2Entry],
  );
  const _ = useCallback((value2) => value[value2], [value]);
  const getProviderWithSettingsByID = useCallback(
    (value2, value4 = {}) => {
      const providerInfo = _(value2);
      if (!providerInfo) return null;
      const callback2Result = getProviderSettingsByID(value2);
      return resolveProviderEndpoints({
        providerInfo,
        settingValues: {
          ...callback2Result,
          ...value4,
        },
      });
    },
    [_, getProviderSettingsByID],
  );
  const checkProviderConfigured = useCallback(
    (providerID) => {
      const valueEntry = value[providerID];
      if (!valueEntry) return false;
      const settingDefinitions = valueEntry.settingDefinitions || [];
      const callback2Result = getProviderSettingsByID(providerID);
      return settingDefinitions.every(
        (settingDefinition) =>
          !settingDefinition.required ||
          !!callback2Result[settingDefinition.name],
      );
    },
    [getProviderSettingsByID, value],
  );
  const hasValidActiveProvider = useMemo(
    () =>
      providers2.some(
        (provider) =>
          provider.id !== CUSTOM_PROVIDER.id &&
          checkProviderConfigured(provider.id),
      ),
    [checkProviderConfigured, providers2],
  );
  const resetPasswordSettings = useCallback(() => {
    setProviderSettings((previousProviderSettings = {}) => {
      const result = {
        ...previousProviderSettings,
      };
      providers2.forEach((provider) => {
        const options = {
          ...(previousProviderSettings[provider.id] || {}),
        };
        const mapped = (provider.settingDefinitions || [])
          .filter((settingDefinition) => settingDefinition.type === "password")
          .map((settingDefinition) => settingDefinition.name);
        if (mapped.length) {
          mapped.forEach((item2) => {
            options[item2] = "";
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
  }, [providers2, setProviderSettings, setUserProfiles]);
  return {
    providers: providers2,
    getProviderInfoByID: _,
    getProviderSettingsByID,
    checkProviderConfigured,
    hasValidActiveProvider,
    resetPasswordSettings,
    getProviderWithSettingsByID,
    isProviderOverriddenByProfile,
  };
};
export { useProviders };
