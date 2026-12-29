import { metrics } from "@sentry/browser";

const defaultModelParameterKeys = [
  "temperature",
  "presencePenalty",
  "frequencyPenalty",
  "topP",
  "topK",
  "maxTokens",
  "safetySettings",
  "promptCachingEnabled",
  "reasoningEffort",
  "contextLimit",
];

/** Old setting name on the server: which provider setting it became. */
const providerSettingKeys = {
  openAIAPIKey: ["openai", "apiKey"],
  openAIOrgID: ["openai", "openAIOrgID"],
  currentCompletionEndpoint: ["openai", "endpoint"],
  anthropicAPIKey: ["anthropic", "apiKey"],
  currentAnthropicEndpoint: ["anthropic", "endpoint"],
  geminiAPIKey: ["google", "apiKey"],
};

/** Settings that older versions of the app stored under their own name. */
function createLegacySettingUpdaters({
  appliedRemoteSettingsRef,
  setDefaultModelParameters,
  setProviderSettings,
  setUserInstalledModelIDs,
}: {
  appliedRemoteSettingsRef: { current: any };
  setDefaultModelParameters: (value: any) => void;
  setProviderSettings: (value: any) => void;
  setUserInstalledModelIDs: (value: any) => void;
}) {
  const updaters: Record<string, any> = {};
  for (const parameterKey of defaultModelParameterKeys) {
    updaters[parameterKey] = (value: any) => {
      appliedRemoteSettingsRef.current.defaultModelParameters = true;
      setDefaultModelParameters((previousDefaultModelParameters: any) => ({
        ...previousDefaultModelParameters,
        [parameterKey]: value,
      }));
    };
  }
  for (const [settingKey, [providerID, providerKey]] of Object.entries(providerSettingKeys)) {
    updaters[settingKey] = (value: any) => {
      appliedRemoteSettingsRef.current.providerSettings = true;
      setProviderSettings((previousProviderSettings = {}) => ({
        ...previousProviderSettings,
        [providerID]: {
          ...((previousProviderSettings as Record<string, any>)?.[providerID] || {}),
          [providerKey]: value,
        },
      }));
    };
  }
  updaters.modelIDsOrder = (modelIDsOrder: any) => {
    if (Array.isArray(modelIDsOrder)) {
      appliedRemoteSettingsRef.current.userInstalledModelIDs = true;
      setUserInstalledModelIDs((previousUserInstalledModelIDs: string[]) =>
        [...previousUserInstalledModelIDs].sort(
          (left, right) =>
            (modelIDsOrder.indexOf(left) + 1 || 10_000) -
            (modelIDsOrder.indexOf(right) + 1 || 10_000),
        ),
      );
    }
  };
  updaters.hiddenModelIDs = (hiddenModelIDs: string[]) => {
    if (Array.isArray(hiddenModelIDs)) {
      appliedRemoteSettingsRef.current.userInstalledModelIDs = true;
      setUserInstalledModelIDs((previousUserInstalledModelIDs: Iterable<string>) => {
        const previousUserInstalledModelIDSet = new Set(previousUserInstalledModelIDs);
        hiddenModelIDs.forEach((item) => previousUserInstalledModelIDSet.delete(item));
        return Array.from(previousUserInstalledModelIDSet);
      });
    }
  };
  return updaters;
}

/** Takes over the settings that were changed on another device. */
export function applyRemoteUserSettings({
  updatedUserSettings,
  updatedHistory,
  userSettings,
  settingsEnabledMap,
  appliedRemoteSettingsRef,
  setDefaultModelParameters,
  setProviderSettings,
  setStateUpdateHistory,
  setUserInstalledModelIDs,
}: {
  updatedUserSettings: Record<string, any>;
  updatedHistory: any;
  userSettings: Record<string, any>;
  settingsEnabledMap: any;
  appliedRemoteSettingsRef: { current: any };
  setDefaultModelParameters: (value: string) => void;
  setProviderSettings: (value: string) => void;
  setStateUpdateHistory: (value: any) => void;
  setUserInstalledModelIDs: (value: string) => void;
}) {
  const settingUpdaters = createLegacySettingUpdaters({
    appliedRemoteSettingsRef,
    setDefaultModelParameters,
    setProviderSettings,
    setUserInstalledModelIDs,
  });
  Object.keys(updatedUserSettings).forEach((updatedUserSettingKey) => {
    const updater =
      userSettings[updatedUserSettingKey]?.updater ||
      settingUpdaters[updatedUserSettingKey] ||
      function () {
        console.error(
          "Updater for this setting not found",
          updatedUserSettingKey,
          updatedUserSettings,
        );
      };
    if (settingUpdaters[updatedUserSettingKey]) {
      metrics.count("legacy_sync_updater_" + updatedUserSettingKey, 1);
    }
    if (settingsEnabledMap[userSettings[updatedUserSettingKey]?.section]) {
      appliedRemoteSettingsRef.current[updatedUserSettingKey] = true;
      updater(updatedUserSettings[updatedUserSettingKey]);
    }
  });
  setStateUpdateHistory((previousStateUpdateHistory: any) => {
    const result = {
      ...previousStateUpdateHistory,
    };
    Object.keys(updatedUserSettings).forEach((updatedUserSettingKey) => {
      result[updatedUserSettingKey] = updatedHistory[updatedUserSettingKey];
    });
    return result;
  });
}
