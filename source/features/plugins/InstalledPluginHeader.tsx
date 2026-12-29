import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { isPluginAllowed } from "./pluginDefinitions.ts";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { GrayCountBadge } from "./ui/GrayCountBadge.tsx";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { InstalledPluginActions } from "./InstalledPluginActions.tsx";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface InstalledPluginHeaderProps {
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  plugin: Plugin;
  chatRuntimeContext: ChatRuntime;
  setShowUpgradeNotice: Dispatch<SetStateAction<boolean>>;
  setEnabledPluginsMap: (nextStateOrUpdater: (previousEnabledPluginsMap: any) => any) => void;
  chatFeatures: Record<string, any> | null | undefined;
  onShare: (event: Plugin) => void;
  setIsEditMode: Dispatch<SetStateAction<boolean>>;
  isBulkUpdating: boolean;
  handleConfirmed: () => Promise<void>;
}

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
}: InstalledPluginHeaderProps) {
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
