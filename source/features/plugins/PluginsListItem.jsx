import { PluginListButton } from "./PluginsListItemElements.jsx";
import { StatusDot } from "../../shared/ui/StatusDot.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { hasRequiredPluginSettings } from "./pluginDefinitions.ts";
import { PluginIcon } from "./PluginIcon.jsx";
import { SmallIconSlot } from "../../shared/ui/text/SmallIconSlot.jsx";
import { PluginDisabledDot, PluginListLabel, PluginListTitle } from "./PluginsListItemElements.jsx";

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
}) {
  const isDisabled = plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL";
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
      cursor={isBulkActionMode && isDisabled ? "notAllowed" : undefined}
      opacity={isBulkActionMode && isDisabled ? "half" : undefined}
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
      <PluginListLabel>
        <SmallIconSlot scale="base">
          <PluginIcon plugin={plugin} />
        </SmallIconSlot>
        <PluginListTitle>{plugin.title}</PluginListTitle>
      </PluginListLabel>
      {isBulkActionMode ? null : enabledPluginsMap[plugin.id]?.enabled ? (
        plugin.mcpHttpPlugin ? (
          getMCPConnectionByPluginID(plugin.id)?.status === "MCP_CONNECTED" ||
          plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ? (
            <StatusDot tone="connected" />
          ) : (
            <StatusDot tone="warning" />
          )
        ) : (plugin.isOrgPlugin && plugin.isServerPlugin) ||
          hasRequiredPluginSettings(plugin, {
            userPluginSettings,
          }) ? (
          <StatusDot tone="connected" />
        ) : (
          <StatusDot tone="warning" />
        )
      ) : (
        <PluginDisabledDot />
      )}
    </PluginListButton>
  );
}
