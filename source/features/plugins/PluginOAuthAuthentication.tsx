import { PluginUserSettingEntriesView } from "./PluginUserSettingEntriesView.tsx";
import { PluginOAuthStatus } from "./PluginOAuthStatus.tsx";
import { useUserPluginSettings } from "./pluginPreferences.ts";
import type { Plugin } from "../../shared/types";

export function PluginOAuthAuthentication({
  plugin,
  onAuthenticated,
}: {
  plugin: Plugin;
  onAuthenticated?: () => void;
}) {
  const [userPluginSettings] = useUserPluginSettings({});
  const userSettingEntries = userPluginSettings?.[plugin.id] || {};
  if (plugin.authenticationType !== "AUTH_TYPE_OAUTH") {
    return null;
  }
  if (plugin.isServerPlugin) {
    return <PluginOAuthStatus pluginUUID={plugin.uuid} onAuthenticated={onAuthenticated} />;
  }
  return (
    <PluginUserSettingEntriesView
      plugin={plugin}
      userSettingEntries={userSettingEntries}
      onAuthenticated={onAuthenticated}
    />
  );
}
