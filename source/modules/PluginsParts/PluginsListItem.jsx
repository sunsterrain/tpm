import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { hasRequiredPluginSettings } from "../ChatUtilities.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GreenBulletDot } from "../components/common/GreenBulletDot.jsx";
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
      className={(function (...args) {
        return args.filter(Boolean).join(" ");
      })(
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
        <Text layout="row" box="4" justify="center" shrinkNone>
          <LabeledCheckbox
            data-element-id="plugins-list-item-checkbox"
            checked={isSelected}
            disabled={isDisabled}
            onChange={() => {}}
          />
        </Text>
      ) : null}
      <Text layout="rowStart" gap="2" minZero grow className="flex-row">
        <Text layout="row" box="4" scale="base" justify="center" shrinkNone>
          <PluginIcon plugin={plugin} />
        </Text>
        <Text scale="sm" tone="strong" transition="colors" truncate>
          {plugin.title}
        </Text>
      </Text>
      {isBulkActionMode ? null : enabledPluginsMap[plugin.id]?.enabled ? (
        plugin.mcpHttpPlugin ? (
          getMCPConnectionByPluginID(plugin.id)?.status === "MCP_CONNECTED" ||
          plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ? (
            <GreenBulletDot />
          ) : (
            <Text box="2" noShrink rounded="full" fill="orange" />
          )
        ) : (plugin.isOrgPlugin && plugin.isServerPlugin) ||
          hasRequiredPluginSettings(plugin, {
            userPluginSettings,
          }) ? (
          <GreenBulletDot />
        ) : (
          <Text box="2" noShrink rounded="full" fill="dot" />
        )
      ) : (
        <Text box="2" noShrink rounded="full" className="bg-gray-500" />
      )}
    </button>
  );
}
