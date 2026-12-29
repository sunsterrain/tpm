import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { StatusDot } from "../../shared/ui/StatusDot.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { hasRequiredPluginSettings } from "./pluginDefinitions.ts";
import { PluginIcon } from "./PluginIcon.tsx";
import { SmallIconSlot } from "../../shared/ui/text/SmallIconSlot.tsx";

import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface PluginsListItemProps {
  plugin: Plugin;
  isEditMode: boolean;
  selectedUUID: string | null;
  onSelect: Dispatch<SetStateAction<string | null>>;
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  getMCPConnectionByPluginID: (id: string) => any;
  userPluginSettings: Record<string, Record<string, any>>;
  isBulkActionMode: boolean;
  isSelected: boolean;
  onToggleSelection: (pluginUUID: string) => void;
}

export function PluginsListItem({
  plugin,
  isEditMode,
  selectedUUID,
  onSelect,
  enabledPluginsMap,
  getMCPConnectionByPluginID,
  userPluginSettings,
  isBulkActionMode,
  isSelected,
  onToggleSelection,
}: PluginsListItemProps) {
  const isDisabled = plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL";
  const isEnabled = enabledPluginsMap[plugin.id]?.enabled;
  const isReady = () => {
    if (plugin.mcpHttpPlugin)
      return (
        getMCPConnectionByPluginID(plugin.id)?.status === "MCP_CONNECTED" ||
        plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"
      );
    return (
      (plugin.isOrgPlugin && plugin.isServerPlugin) ||
      hasRequiredPluginSettings(plugin, { userPluginSettings })
    );
  };
  return (
    <PluginListButton
      data-element-id="plugins-list-item"
      data-element-key={plugin.uuid}
      disabled={isEditMode}
      onClick={() => {
        if (isBulkActionMode) {
          if (!isDisabled) {
            onToggleSelection?.(plugin.uuid);
          }
        } else {
          onSelect(plugin.uuid);
        }
      }}
      className={`${isBulkActionMode && isDisabled ? "cursor-not-allowed" : ""} ${isBulkActionMode && isDisabled ? "opacity-50" : ""}`}
      checked={isBulkActionMode && isSelected}
      idle={plugin.uuid !== selectedUUID || isBulkActionMode}
    >
      {isBulkActionMode ? (
        <SmallIconSlot>
          <LabeledCheckbox
            data-element-id="plugins-list-item-checkbox"
            checked={isSelected}
            disabled={isDisabled}
            onChange={() => {}}
          />
        </SmallIconSlot>
      ) : null}
      <span className="flex items-center justify-start gap-2 min-w-0 flex-1 flex-row">
        <SmallIconSlot className="text-base">
          <PluginIcon plugin={plugin} />
        </SmallIconSlot>
        <span className="text-sm text-slate-900 dark:text-white transition-colors truncate">
          {plugin.title}
        </span>
      </span>
      {isBulkActionMode ? null : isEnabled ? (
        <StatusDot tone={isReady() ? "connected" : "warning"} />
      ) : (
        <span className="h-2 w-2 shrink-0 rounded-full bg-gray-500" />
      )}
    </PluginListButton>
  );
}

type PluginListButtonProps = Omit<ButtonProps, "checked" | "idle"> & {
  checked: boolean;
  idle: boolean;
};

function PluginListButton({ checked, idle, ...props }: PluginListButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "flex items-center justify-between text-slate-900 dark:text-white rounded-xl gap-2 w-full transition-all text-sm px-3 relative focus-visible:outline-slate-900 py-2.5 dark:focus-visible:outline-white",
        checked
          ? "bg-slate-900/20 dark:bg-white/20"
          : idle
            ? "hover:bg-slate-900/10 dark:hover:bg-white/20"
            : "bg-slate-900/20 dark:bg-white/20",
        props.className,
      )}
    />
  );
}
