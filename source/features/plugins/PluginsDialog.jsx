import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { useEnabledPluginsMap } from "./pluginPreferences.ts";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { isSkillPlugin } from "../agents/skills.ts";
import { isPluginAllowed } from "./pluginDefinitions.ts";
import { PluginOverview } from "./PluginOAuthCredentialsForm.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getPluginFunctions } from "../../services/storage/ChatStorage.ts";
import { PluginIcon } from "./PluginIcon.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useState } from "react";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { GrayCountBadge } from "./ui/GrayCountBadge.jsx";
import { PluginTitleHeading } from "./ui/PluginTitleHeading.jsx";

export function PluginsDialog({ open, setOpen, plugin }) {
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [showNotAllowed, setShowNotAllowed] = useState(false);
  const chatRuntimeContext = useChatRuntimeContext();
  const internalPlugin = plugin?.internalPlugin && !plugin.userSettings?.length;
  const isAllowed = isPluginAllowed(plugin, chatRuntimeContext.userCanUse("unlimitedPlugins"));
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
          <ConfigurableToggleSwitch
            data-element-id="plugins-dialog-enable-toggle"
            className={internalPlugin ? "mb-4" : undefined}
            allowShrink={true}
            enabled={!!enabledPluginsMap[plugin.id]?.enabled}
            setEnabled={(enabled) => {
              if (!isAllowed && enabled) setShowNotAllowed(true);
              else {
                setShowNotAllowed(false);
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
            labelOrder="last"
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
