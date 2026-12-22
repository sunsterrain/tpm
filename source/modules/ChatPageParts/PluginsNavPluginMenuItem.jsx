import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../ChatPage.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { hasRequiredPluginSettings } from "../ChatUtilities.jsx";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function PluginsNavPluginMenuItem({
  plugin,
  enabledPluginsMap,
  userPluginSettings,
  activatePlugins,
  onOpenPluginSettings,
  setEnabledPluginsMap,
  disabled = false,
  disabledReason,
}) {
  const enabled = enabledPluginsMap[plugin.id]?.enabled || false;
  return (
    <MenuItem>
      <SplitRow
        data-element-id="plugins-nav-plugin-menu-item"
        data-element-key={plugin.uuid}
        data-tooltip-id={disabled ? "global" : undefined}
        data-tooltip-content={disabled ? disabledReason : undefined}
        gap="2"
        fullWidth
        textSize="base"
        weight="normal"
        px="2"
        py="1.5"
        className={joinClassNames(
          "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 rounded-[10px] sm:text-sm transition-colors",
          disabled
            ? "opacity-50 cursor-not-allowed"
            : "cursor-pointer active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10",
        )}
        onClick={() => {
          if (!disabled) {
            onOpenPluginSettings(plugin);
          }
        }}
      >
        <SplitRow gap="2" fullWidth>
          <CenteredRow gap="2" truncate>
            <PluginIcon plugin={plugin} size="size6" />
            <Stack truncate>{plugin.title}</Stack>
            {getPluginFunctions(plugin).find(
              (pluginFunction) => pluginFunction.implementationType === "mcp",
            ) ? (
              <Text
                className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                scale="xs"
                weight="medium"
                px="1.5"
                py="0.5"
                rounded="full"
              >
                MCP
              </Text>
            ) : null}
            {(plugin.isOrgPlugin && plugin.isServerPlugin) ||
            !enabledPluginsMap[plugin.id]?.enabled ||
            hasRequiredPluginSettings(plugin, {
              userPluginSettings,
            }) ? null : (
              <span className="w-2 h-2 bg-red-600 dark:bg-red-500 rounded-full" />
            )}
          </CenteredRow>
          <ConfigurableToggleSwitch
            data-element-id="plugins-nav-plugin-toggle"
            locked={!activatePlugins || disabled}
            enabled={enabled}
            setEnabled={(enabled) => {
              if (!disabled) {
                setEnabledPluginsMap((previousEnabledPluginsMap) => ({
                  ...previousEnabledPluginsMap,
                  [plugin.id]: {
                    enabled,
                  },
                }));
              }
            }}
          />
        </SplitRow>
      </SplitRow>
    </MenuItem>
  );
}
