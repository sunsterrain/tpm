import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { PluginIcon } from "./PluginIcon.tsx";
import { hasRequiredPluginSettings } from "./pluginDefinitions.ts";
import { MenuItem } from "@headlessui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { GrayCountBadge } from "./ui/GrayCountBadge.tsx";
import { PluginMenuRow } from "./ui/PluginMenuRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { Plugin } from "../../shared/types";

function PluginErrorDot(props: TextProps) {
  return <Text box="2" rounded="full" fill="redStrong" className="dark:bg-red-500" {...props} />;
}

interface PluginsNavPluginMenuItemProps {
  plugin: Plugin;
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  userPluginSettings: Record<string, Record<string, any>>;
  activatePlugins: boolean;
  onOpenPluginSettings: (event: Plugin) => void;
  setEnabledPluginsMap: (nextStateOrUpdater: (previousEnabledPluginsMap: any) => any) => void;
  disabled?: boolean;
  disabledReason: string;
}

export function PluginsNavPluginMenuItem({
  plugin,
  enabledPluginsMap,
  userPluginSettings,
  activatePlugins,
  onOpenPluginSettings,
  setEnabledPluginsMap,
  disabled = false,
  disabledReason,
}: PluginsNavPluginMenuItemProps) {
  const enabled = enabledPluginsMap[plugin.id]?.enabled || false;
  return (
    <MenuItem>
      <PluginMenuRow
        data-element-id="plugins-nav-plugin-menu-item"
        data-element-key={plugin.uuid}
        data-tooltip-id={disabled ? "global" : undefined}
        data-tooltip-content={disabled ? disabledReason : undefined}
        weight="normal"
        textSizeSm="sm"
        disabled={disabled}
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
