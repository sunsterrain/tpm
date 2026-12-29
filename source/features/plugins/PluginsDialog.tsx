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
import { useState } from "react";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { GrayCountBadge } from "./ui/GrayCountBadge.tsx";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.tsx";
import type { Plugin } from "../../shared/types";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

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
                <InlineRow box="8" noShrink extraClassName="justify-center">
                  <PluginIcon size="medium" plugin={plugin} />
                </InlineRow>
                <Text minZero breakWords>
                  {plugin?.title}
                </Text>
                {getPluginFunctions(plugin).find(
                  (pluginFunction) => pluginFunction.implementationType === "mcp",
                ) ? (
                  <GrayCountBadge>MCP</GrayCountBadge>
                ) : null}
              </PluginTitleHeading>
            }
          />
          {!isAllowed && showNotAllowed ? (
            <Stack my="4">
              <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
            </Stack>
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
