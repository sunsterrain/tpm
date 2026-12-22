export const migrateUserProfileAPIKeys = (userProfiles) => {
  if (!Array.isArray(userProfiles))
    return {
      userProfiles,
      changed: false,
    };
  let changed = false;
  const record = {
    openai: "openAIAPIKey",
    anthropic: "anthropicAPIKey",
    google: "geminiAPIKey",
  };
  return {
    userProfiles: userProfiles.map((userProfile) => {
      if (!userProfile?.assignedAPIKey) return userProfile;
      const record2 = Object.fromEntries(
        Object.entries(record)
          .map(([key, value4]) => {
            const apiKey = userProfile.assignedAPIKey[value4];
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
      Object.entries(record2).forEach(([key, value4]) => {
        providerSettings[key] = {
          ...(providerSettings[key] || {}),
          ...value4,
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
