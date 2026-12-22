export const hasRequiredPluginSettings = (
  plugin,
  { userPluginSettings, idField = "id" } = {},
) => {
  if (
    !plugin ||
    !plugin.userSettings ||
    !Array.isArray(plugin.userSettings) ||
    !plugin.userSettings.some((userSetting) => userSetting.required)
  )
    return true;
  if (!userPluginSettings) return false;
  const userPluginSetting = userPluginSettings[plugin[idField]] || {};
  for (const userSetting of plugin.userSettings.filter(
    (userSetting) => userSetting.required,
  )) {
    if (!userPluginSetting[userSetting.name]) return false;
  }
  return true;
};
