import { PluginIcon } from "./PluginIcon.tsx";
import { OverlapRow } from "./ui/OverlapRow.tsx";
import { OverlappingIconBadge } from "./ui/OverlappingIconBadge.tsx";

interface EnabledPluginIconsProps {
  plugins: any[];
  inactive: boolean;
  availableToolIDs: Set<string>;
}

/** The first three plugins as overlapping icons, with a count of the rest. */
export function EnabledPluginIcons({
  plugins,
  inactive,
  availableToolIDs,
}: EnabledPluginIconsProps) {
  const previewPlugins = plugins.slice(0, 3).reverse();
  return (
    <div
      data-element="enabled-plugins-indicator"
      className={`flex items-center gap-x-1.5 ${inactive ? "grayscale" : ""}`}
    >
      <OverlapRow>
        {previewPlugins.map((plugin: any) => {
          const isUnsupportedProviderTool =
            plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
            plugin.providerToolID &&
            !availableToolIDs.has(plugin.providerToolID);
          return (
            <OverlappingIconBadge
              data-element-id="enabled-plugin-icon"
              data-element-key={plugin.uuid}
              className={isUnsupportedProviderTool ? "opacity-50" : ""}
              key={plugin.uuid}
            >
              <PluginIcon plugin={plugin} size="extra-small" />
            </OverlappingIconBadge>
          );
        })}
      </OverlapRow>
      {plugins.length > 3 && (
        <span
          data-element-id="enabled-plugins-count"
          className="text-slate-900 dark:text-white text-sm leading-none"
        >
          +{plugins.length - 3}
        </span>
      )}
    </div>
  );
}
