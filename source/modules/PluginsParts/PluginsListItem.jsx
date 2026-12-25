import { joinClassNames } from "../ui/joinClassNames.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { hasRequiredPluginSettings } from "../ChatUtilities.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";

import { GreenBulletDot } from "../components/common/GreenBulletDot.jsx";
import { OrangeStatusDot } from "../components/text/OrangeStatusDot.jsx";
import { SmallIconSlot } from "../components/text/SmallIconSlot.jsx";
import {
  PluginDisabledDot,
  PluginListLabel,
  PluginListTitle,
} from "./PluginsListItemElements.jsx";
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
    <button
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
      className={joinClassNames(
        "justify-between focus-visible:outline-slate-900 dark:focus-visible:outline-white text-sm text-slate-900 dark:text-white w-full relative flex items-center gap-2 transition-all px-3 py-2.5 rounded-xl",
        isBulkActionMode && isSelected
          ? "bg-slate-900/20 dark:bg-white/20"
          : plugin.uuid !== selectedUUID || isBulkActionMode
            ? "hover:bg-slate-900/10 dark:hover:bg-white/20"
            : "bg-slate-900/20 dark:bg-white/20",
        isBulkActionMode && isDisabled ? "opacity-50 cursor-not-allowed" : "",
      )}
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
            <GreenBulletDot />
          ) : (
            <OrangeStatusDot />
          )
        ) : (plugin.isOrgPlugin && plugin.isServerPlugin) ||
          hasRequiredPluginSettings(plugin, {
            userPluginSettings,
          }) ? (
          <GreenBulletDot />
        ) : (
          <OrangeStatusDot fill="dot" />
        )
      ) : (
        <PluginDisabledDot />
      )}
    </button>
  );
}
