import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import * as React from "react";
import {
  providers,
  SETAPP_PROVIDER,
  CUSTOM_PROVIDER,
  getDefaultProviderSettings,
  resolveProviderEndpoints,
} from "../ProviderCatalog.jsx";
import { createPersistedState } from "../LocalState.jsx";
import { decryptPayload } from "../ChatUtilities.jsx";
let useUserProfiles = createPersistedState("useUserProfiles"),
  useProviderSettings = createPersistedState("useProviderSettings");
const useProviders = () => {
  let [userProfiles, setUserProfiles] = useUserProfiles([]),
    [providerSettings, setProviderSettings] = useProviderSettings({}),
    chatRuntimeContext = useChatRuntimeContext(),
    serverHostConfig = useServerHostConfig(),
    decryptPassword = chatRuntimeContext.decryptPassword,
    items = React.useMemo(() => {
      let managed =
          serverHostConfig.managed && !serverHostConfig.allowUserAPIKey,
        managed2 = serverHostConfig.managed && serverHostConfig.allowUserAPIKey;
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
    }, [serverHostConfig]),
    value = React.useMemo(
      () => Object.fromEntries(items.map((item) => [item.id, item])),
      [items],
    ),
    callback = React.useCallback(
      (value2) => {
        let settingDefinitions = value[value2]?.settingDefinitions || [],
          providerSettings2 = userProfiles?.find?.(
            (userProfile) => userProfile.isCurrent,
          )?.providerSettings,
          providerSettings2Entry = providerSettings2?.[value2] || {};
        return providerSettings2 &&
          settingDefinitions.every(
            (settingDefinition) =>
              !settingDefinition.required ||
              !!providerSettings2Entry[settingDefinition.name],
          )
          ? providerSettings2Entry
          : {};
      },
      [value, userProfiles],
    ),
    value3 = React.useCallback(
      (value2) => Object.keys(callback(value2)).length > 0,
      [callback],
    ),
    callback2 = React.useCallback(
      (value2) => {
        let valueEntry = value[value2],
          settingDefinitions = valueEntry?.settingDefinitions || [],
          providerSetting = providerSettings[value2] || {},
          record = callback(value2),
          matches = Object.keys(record).length > 0,
          value4 = settingDefinitions.some(
            (settingDefinition) =>
              settingDefinition.name === "useTypingMindProxy" &&
              settingDefinition.defaultValue !== true,
          ),
          { useTypingMindProxy, ...value5 } = providerSetting,
          value6 = Object.fromEntries(
            Object.entries({
              ...(matches && value4 ? value5 : providerSetting),
              ...record,
            }).map(([value7, text]) =>
              text &&
              typeof text == "string" &&
              settingDefinitions.some(
                (settingDefinition) =>
                  settingDefinition.name === value7 &&
                  settingDefinition.type === "password",
              )
                ? [
                    value7,
                    ((text2, value8) => {
                      if (!text2.startsWith("encrypted-") || !value8)
                        return text2;
                      try {
                        return decryptPayload(text2, value8);
                      } catch (error) {
                        return null;
                      }
                    })(text, decryptPassword),
                  ]
                : [value7, text],
            ),
          );
        return getDefaultProviderSettings({
          settingDefinitions: settingDefinitions,
          settingsValues: value6,
        });
      },
      [providerSettings, value, decryptPassword, callback],
    ),
    _ = React.useCallback((value2) => value[value2], [value]),
    value9 = React.useCallback(
      (value2, value4 = {}) => {
        let value5 = _(value2);
        if (!value5) return null;
        let callback2Result = callback2(value2);
        return resolveProviderEndpoints({
          providerInfo: value5,
          settingValues: {
            ...callback2Result,
            ...value4,
          },
        });
      },
      [_, callback2],
    ),
    callback3 = React.useCallback(
      (value2) => {
        let valueEntry = value[value2];
        if (!valueEntry) return false;
        let settingDefinitions = valueEntry.settingDefinitions || [],
          callback2Result = callback2(value2);
        return settingDefinitions.every(
          (settingDefinition) =>
            !settingDefinition.required ||
            !!callback2Result[settingDefinition.name],
        );
      },
      [callback2, value],
    ),
    value10 = React.useMemo(
      () =>
        items.some(
          (item) => item.id !== CUSTOM_PROVIDER.id && callback3(item.id),
        ),
      [callback3, items],
    ),
    value11 = React.useCallback(() => {
      setProviderSettings((previousProviderSettings = {}) => {
        let result = {
          ...previousProviderSettings,
        };
        items.forEach((item) => {
          let options = {
              ...(previousProviderSettings[item.id] || {}),
            },
            mapped = (item.settingDefinitions || [])
              .filter((item2) => item2.type === "password")
              .map((item2) => item2.name);
          if (mapped.length) {
            mapped.forEach((item2) => {
              options[item2] = "";
            });
            result[item.id] = options;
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
    }, [items, setProviderSettings, setUserProfiles]);
  return {
    providers: items,
    getProviderInfoByID: _,
    getProviderSettingsByID: callback2,
    checkProviderConfigured: callback3,
    hasValidActiveProvider: value10,
    resetPasswordSettings: value11,
    getProviderWithSettingsByID: value9,
    isProviderOverriddenByProfile: value3,
  };
};
export { useProviders };
