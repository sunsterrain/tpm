import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";

import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { isPluginAllowed } from "./pluginDefinitions.ts";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.tsx";

import { PluginIcon } from "./PluginIcon.tsx";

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
    <div className="flex justify-between items-center gap-4 flex-wrap shrink-0">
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
            <span className="flex items-center h-8 w-8 justify-center shrink-0">
              <PluginIcon size="medium" plugin={plugin} />
            </span>
            <span className="truncate">{plugin.title}</span>
            {getPluginFunctions(plugin).find(
              (pluginFunction) => pluginFunction.implementationType === "mcp",
            ) ? (
              <GrayCountBadge className="shrink-0">MCP</GrayCountBadge>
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
    </div>
  );
}
