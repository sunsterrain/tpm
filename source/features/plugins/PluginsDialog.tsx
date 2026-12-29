import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { useEnabledPluginsMap } from "./pluginPreferences.ts";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.tsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.tsx";
import { isSkillPlugin } from "../agents/skills.ts";
import { isPluginAllowed } from "./pluginDefinitions.ts";
import { PluginOverview } from "./PluginOAuthCredentialsForm.tsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { PluginIcon } from "./PluginIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useState, type Dispatch, type SetStateAction, type ComponentProps } from "react";

import { GrayCountBadge } from "./ui/GrayCountBadge.tsx";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.tsx";
import type { Plugin } from "../../shared/types";

type PluginEnabledSwitchProps = Omit<
  ComponentProps<typeof ConfigurableToggleSwitch>,
  "spacedBelow"
> & {
  spacedBelow: boolean | undefined;
};

function PluginEnabledSwitch({ spacedBelow, ...props }: PluginEnabledSwitchProps) {
  return (
    <ConfigurableToggleSwitch
      allowShrink={true}
      labelOrder="last"
      className={spacedBelow ? "mb-4" : undefined}
      {...props}
    />
  );
}

interface PluginsDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  plugin: Plugin | null;
}

export function PluginsDialog({ open, setOpen, plugin }: PluginsDialogProps) {
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [showNotAllowed, setShowNotAllowed] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const internalPlugin = plugin?.internalPlugin && !plugin.userSettings?.length;
  const isAllowed = isPluginAllowed(plugin!, chatRuntimeContext.userCanUse("unlimitedPlugins"));
  return (
    <AppDialog
      data-element-id="plugins-dialog"
      size="3xl"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      position="top"
    >
      {plugin ? (
        <div>
          <PluginEnabledSwitch
            data-element-id="plugins-dialog-enable-toggle"
            spacedBelow={internalPlugin}
            enabled={!!enabledPluginsMap[plugin.id]?.enabled}
            setEnabled={(enabled) => {
              if (!isAllowed && enabled) setShowNotAllowed(true);
              else {
                setShowNotAllowed(false);
                setEnabledPluginsMap((previousEnabledPluginsMap: any) => ({
                  ...previousEnabledPluginsMap,
                  [plugin.id]: {
                    enabled,
                  },
                }));
              }
            }}
            label={
              <PluginTitleHeading>
                <span className="flex items-center h-8 w-8 shrink-0 justify-center">
                  <PluginIcon size="medium" plugin={plugin} />
                </span>
                <span className="min-w-0 break-words">{plugin?.title}</span>
                {getPluginFunctions(plugin).find(
                  (pluginFunction) => pluginFunction.implementationType === "mcp",
                ) ? (
                  <GrayCountBadge>MCP</GrayCountBadge>
                ) : null}
              </PluginTitleHeading>
            }
          />
          {!isAllowed && showNotAllowed ? (
            <div className="my-4">
              <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
            </div>
          ) : null}
          {internalPlugin ? (
            <PluginOverview plugin={plugin} />
          ) : isSkillPlugin(plugin) ? (
            <SkillResourcesTree openedSkill={plugin} key={plugin?.uuid} />
          ) : (
            <PluginDetailsAndSettings plugin={plugin} key={plugin?.uuid} />
          )}
        </div>
      ) : null}
    </AppDialog>
  );
}
