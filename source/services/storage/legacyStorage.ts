import { getAppStorage, getLocalStorage, isUsingLocalStorageFallback } from "./Storage.ts";
import { tryParseJson } from "../../shared/utils/data.ts";

export async function clearAllStorageEntries() {
  const storedKeys = (await getAppStorage().entries()).map(
    ([key, entryValue]: [string, any]) => key,
  );
  await getAppStorage().delMany(storedKeys);
}

export const migrateUserProfileAPIKeys = (userProfiles: any[]) => {
  if (!Array.isArray(userProfiles))
    return {
      userProfiles,
      changed: false,
    };
  let changed = false;
  const keyFieldsByProvider = {
    openai: "openAIAPIKey",
    anthropic: "anthropicAPIKey",
    google: "geminiAPIKey",
  };
  return {
    userProfiles: userProfiles.map((userProfile) => {
      if (!userProfile?.assignedAPIKey) return userProfile;
      const apiKeysByProvider = Object.fromEntries(
        Object.entries(keyFieldsByProvider as Record<string, string>)
          .map(([key, keyFieldName]) => {
            const apiKey = userProfile.assignedAPIKey[keyFieldName];
            return apiKey
              ? [
                  key,
                  {
                    apiKey,
                  },
                ]
              : null;
          })
          .filter((entry) => entry !== null),
      );
      changed = true;
      const migratedProfile = {
        ...userProfile,
      };
      delete migratedProfile.assignedAPIKey;
      const providerSettings = {
        ...(migratedProfile.providerSettings || {}),
      };
      Object.entries(apiKeysByProvider).forEach(([key, providerKeys]) => {
        providerSettings[key] = {
          ...(providerSettings[key] || {}),
          ...(providerKeys as Record<string, any>),
        };
      });
      return {
        ...migratedProfile,
        providerSettings,
      };
    }),
    changed,
  };
};

export const migrateUserPromptsToIndexedDB = async () => {
  const storedPrompts = tryParseJson(getLocalStorage().getItem("TM_useUserPrompts"));
  if (storedPrompts && Array.isArray(storedPrompts) && !(await isUsingLocalStorageFallback())) {
    await getAppStorage().set("TM_useUserPrompts", storedPrompts);
    getLocalStorage().removeItem("TM_useUserPrompts");
  }
};

export const migrateUserCharactersToIndexedDB = async () => {
  const storedCharacters = tryParseJson(getLocalStorage().getItem("TM_useUserCharacters"));
  if (
    storedCharacters &&
    Array.isArray(storedCharacters) &&
    !(await isUsingLocalStorageFallback())
  ) {
    await getAppStorage().set("TM_useUserCharacters", storedCharacters);
    getLocalStorage().removeItem("TM_useUserCharacters");
  }
};

export const migrateInstalledPluginsToIndexedDB = async () => {
  const storedPlugins = tryParseJson(getLocalStorage().getItem("TM_useInstalledPlugins"));
  if (storedPlugins && Array.isArray(storedPlugins) && !(await isUsingLocalStorageFallback())) {
    await getAppStorage().set("TM_useInstalledPlugins", storedPlugins);
    getLocalStorage().removeItem("TM_useInstalledPlugins");
  }
};

export const migrateDarkThemeToThemeMode = async () => {
  const parsedJson = tryParseJson(getLocalStorage().getItem("TM_useDarkTheme"));
  if (parsedJson !== null) {
    getLocalStorage().setItem("TM_useThemeMode", JSON.stringify(parsedJson ? "dark" : "light"));
    getLocalStorage().removeItem("TM_useDarkTheme");
  }
};
