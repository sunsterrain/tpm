export let migrateUserProfileAPIKeys = (value2) => {
  if (!Array.isArray(value2))
    return {
      userProfiles: value2,
      changed: false,
    };
  let flag = false,
    record = {
      openai: "openAIAPIKey",
      anthropic: "anthropicAPIKey",
      google: "geminiAPIKey",
    };
  return {
    userProfiles: value2.map((item) => {
      if (!item?.assignedAPIKey) return item;
      let record2 = Object.fromEntries(
        Object.entries(record)
          .map(([value3, value4]) => {
            let value5 = item.assignedAPIKey[value4];
            return value5
              ? [
                  value3,
                  {
                    apiKey: value5,
                  },
                ]
              : null;
          })
          .filter(Boolean),
      );
      flag = true;
      let options = {
        ...item,
      };
      delete options.assignedAPIKey;
      let options3 = {
        ...(options.providerSettings || {}),
      };
      Object.entries(record2).forEach(([value3, value4]) => {
        options3[value3] = {
          ...(options3[value3] || {}),
          ...value4,
        };
      });
      return {
        ...options,
        providerSettings: options3,
      };
    }),
    changed: flag,
  };
};
