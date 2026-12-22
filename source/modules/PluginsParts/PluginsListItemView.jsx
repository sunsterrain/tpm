import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import "../Plugins.jsx";
import { hasRequiredPluginSettings } from "../ChatUtilities.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { Text } from "../components/ui/Text.jsx";
import { GreenBulletDot } from "../components/common/GreenBulletDot.jsx";
export function PluginsListItemView({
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
  let isDisabled = "PLUGIN_TYPE_PROVIDER_TOOL" === plugin.pluginType;
  return (
    <button
      data-element-id="plugins-list-item"
      data-element-key={plugin.uuid}
      disabled={isEditMode}
      onClick={() => {
        isBulkActionMode
          ? isDisabled || onToggleSelection?.(plugin.uuid)
          : onSelect(plugin.uuid);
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
        <span className="flex items-center justify-center w-4 h-4 flex-shrink-0">
          <LabeledCheckbox
            data-element-id="plugins-list-item-checkbox"
            checked={isSelected}
            disabled={isDisabled}
            onChange={() => {}}
          />
        </span>
      ) : null}
      <Text
        flex
        className="flex-row items-center justify-start"
        gap="2"
        minZero
        grow
      >
        <span className="flex items-center justify-center w-4 h-4 text-base flex-shrink-0">
          <PluginIcon plugin={plugin} />
        </span>
        <Text scale="sm" tone="strong" className="transition-colors" truncate>
          {plugin.title}
        </Text>
      </Text>
      {isBulkActionMode ? null : enabledPluginsMap[plugin.id]?.enabled ? (
        plugin.mcpHttpPlugin ? (
          getMCPConnectionByPluginID(plugin.id)?.status === "MCP_CONNECTED" ||
          "PLUGIN_TYPE_PROVIDER_TOOL" === plugin.pluginType ? (
            <GreenBulletDot />
          ) : (
            <span className="w-2 h-2 bg-orange-500 rounded-full shrink-0" />
          )
        ) : (plugin.isOrgPlugin && plugin.isServerPlugin) ||
          hasRequiredPluginSettings(plugin, {
            userPluginSettings,
          }) ? (
          <GreenBulletDot />
        ) : (
          <span className="w-2 h-2 bg-red-500 rounded-full shrink-0" />
        )
      ) : (
        <span className="w-2 h-2 bg-gray-500 rounded-full shrink-0" />
      )}
    </button>
  );
}
