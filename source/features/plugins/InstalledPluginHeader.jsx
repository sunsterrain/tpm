import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { isPluginAllowed } from "./pluginDefinitions.ts";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { GrayCountBadge } from "./ui/GrayCountBadge.jsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { InstalledPluginActions } from "./InstalledPluginActions.jsx";

export function InstalledPluginHeader({
  enabledPluginsMap,
  plugin,
  chatRuntimeContext,
  setShowUpgradeNotice,
  setEnabledPluginsMap,
  chatFeatures,
  onShare,
  setIsEditMode,
  isBulkUpdating,
  handleConfirmed,
}) {
  return (
    <SplitRow gap="4" wrapItems noShrink>
      <ConfigurableToggleSwitch
        data-element-id="plugins-manager-enable-toggle"
        allowShrink={true}
        enabled={!!enabledPluginsMap[plugin.id]?.enabled}
        setEnabled={(enabled) => {
          if (
            !isPluginAllowed(plugin, chatRuntimeContext.userCanUse("unlimitedPlugins")) &&
            enabled
          )
            setShowUpgradeNotice(true);
          else {
            setShowUpgradeNotice(false);
            setEnabledPluginsMap((previousEnabledPluginsMap) => ({
              ...previousEnabledPluginsMap,
              [plugin.id]: {
                enabled,
              },
            }));
          }
        }}
        label={
          <PluginTitleHeading>
            <InlineRow box="8" extraClassName="justify-center" noShrink>
              <PluginIcon size="medium" plugin={plugin} />
            </InlineRow>
            <Text truncate>{plugin.title}</Text>
            {getPluginFunctions(plugin).find(
              (pluginFunction) => pluginFunction.implementationType === "mcp",
            ) ? (
              <GrayCountBadge noShrink>MCP</GrayCountBadge>
            ) : null}
          </PluginTitleHeading>
        }
        labelOrder="last"
        key={plugin.id}
      />
      {plugin.mcpDetails?.generated ||
      plugin.internalPlugin ||
      plugin.isOrgPlugin ||
      !isChatFeatureEnabled("addNewPlugins", chatFeatures) ? null : (
        <InstalledPluginActions
          plugin={plugin}
          onShare={onShare}
          setIsEditMode={setIsEditMode}
          isBulkUpdating={isBulkUpdating}
          handleConfirmed={handleConfirmed}
        />
      )}
    </SplitRow>
  );
}
