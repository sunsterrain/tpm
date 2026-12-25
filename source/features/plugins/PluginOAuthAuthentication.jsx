import { PluginUserSettingEntriesView } from "./PluginUserSettingEntriesView.jsx";
import { PluginOAuthStatus } from "./PluginOAuthStatus.jsx";
import { useUserPluginSettings } from "./pluginPreferences.js";

export function PluginOAuthAuthentication({ plugin, onAuthenticated }) {
  const [userPluginSettings] = useUserPluginSettings({});
  const userSettingEntries = userPluginSettings?.[plugin.id] || {};
  if (plugin.authenticationType !== "AUTH_TYPE_OAUTH") {
    return null;
  }
  if (plugin.isServerPlugin) {
    return (
      <PluginOAuthStatus
        pluginUUID={plugin.uuid}
        onAuthenticated={onAuthenticated}
      />
    );
  }
  return (
    <PluginUserSettingEntriesView
      plugin={plugin}
      userSettingEntries={userSettingEntries}
      onAuthenticated={onAuthenticated}
    />
  );
}
