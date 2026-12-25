import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { hasRequiredPluginSettings } from "./pluginDefinitions.js";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { GrayCountBadge } from "../../shared/ui/text/GrayCountBadge.jsx";
import { PluginMenuRow } from "../../shared/ui/layout/PluginMenuRow.jsx";
import { PluginErrorDot } from "./PluginErrorDot.jsx";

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
      <PluginMenuRow
        data-element-id="plugins-nav-plugin-menu-item"
        data-element-key={plugin.uuid}
        data-tooltip-id={disabled ? "global" : undefined}
        data-tooltip-content={disabled ? disabledReason : undefined}
        weight="normal"
        className={joinClassNames(
          "data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 sm:text-sm",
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
              <GrayCountBadge>MCP</GrayCountBadge>
            ) : null}
            {(plugin.isOrgPlugin && plugin.isServerPlugin) ||
            !enabledPluginsMap[plugin.id]?.enabled ||
            hasRequiredPluginSettings(plugin, {
              userPluginSettings,
            }) ? null : (
              <PluginErrorDot />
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
      </PluginMenuRow>
    </MenuItem>
  );
}
