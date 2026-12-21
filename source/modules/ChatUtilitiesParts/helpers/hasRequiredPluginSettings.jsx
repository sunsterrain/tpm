export let hasRequiredPluginSettings = (
  value2,
  { userPluginSettings, idField = "id" } = {},
) => {
  if (
    !value2 ||
    !value2.userSettings ||
    !Array.isArray(value2.userSettings) ||
    !value2.userSettings.some((userSetting) => userSetting.required)
  )
    return true;
  if (!userPluginSettings) return false;
  let userPluginSetting = userPluginSettings[value2[idField]] || {};
  for (let item of value2.userSettings.filter(
    (userSetting) => userSetting.required,
  ))
    if (!userPluginSetting[item.name]) return false;
  return true;
};
