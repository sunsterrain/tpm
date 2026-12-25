export const migrateUserProfileAPIKeys = (userProfiles) => {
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
        Object.entries(keyFieldsByProvider)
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
          .filter(Boolean),
      );
      changed = true;
      const options = {
        ...userProfile,
      };
      delete options.assignedAPIKey;
      const providerSettings = {
        ...(options.providerSettings || {}),
      };
      Object.entries(apiKeysByProvider).forEach(([key, providerKeys]) => {
        providerSettings[key] = {
          ...(providerSettings[key] || {}),
          ...providerKeys,
        };
      });
      return {
        ...options,
        providerSettings,
      };
    }),
    changed,
  };
};
