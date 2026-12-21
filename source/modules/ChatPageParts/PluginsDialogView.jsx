import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useEnabledPluginsMap4 } from "../ChatPage.jsx";
import { PluginDetailsAndSettings } from "../plugins/PluginDetailsAndSettings.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { isSkillPlugin } from "../ChatUtilities.jsx";
import { PluginOverview } from "../plugins/PluginOAuthCredentialsForm.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { getPluginFunctions } from "../ChatStorage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { AppDialog } from "../Dialog.jsx";
import { isPluginAllowed } from "../ChatUtilities.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import * as React from "react";
export function PluginsDialogView({ open, setOpen, plugin }) {
  let [enabledPluginsMap4, setEnabledPluginsMap4] = useEnabledPluginsMap4({}),
    [i, r] = React.useState(false),
    l = useChatRuntimeContext(),
    o = plugin?.internalPlugin && !plugin.userSettings?.length,
    d = isPluginAllowed(plugin, l.userCanUse("unlimitedPlugins"));
  return (
    <AppDialog
      data-element-id="plugins-dialog"
      max={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
      position="top"
    >
      {plugin ? (
        <div>
          <ConfigurableToggleSwitch
            data-element-id="plugins-dialog-enable-toggle"
            className={o ? "mb-4" : void 0}
            allowShrink={true}
            enabled={!!enabledPluginsMap4[plugin.id]?.enabled}
            setEnabled={(e) => {
              if (!d && e) r(true);
              else {
                r(false);
                setEnabledPluginsMap4((t) => ({
                  ...t,
                  [plugin.id]: {
                    enabled: e,
                  },
                }));
              }
            }}
            label={
              <h2 className="min-w-0 text-2xl font-semibold flex items-center justify-start gap-2">
                <span className="w-8 h-8 shrink-0 flex items-center justify-center">
                  <PluginIcon size="medium" plugin={plugin} />
                </span>
                <span className="min-w-0 break-words">{plugin?.title}</span>
                {getPluginFunctions(plugin).find(
                  (e) => "mcp" === e.implementationType,
                ) ? (
                  <span className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-medium px-1.5 py-0.5 rounded-full">
                    MCP
                  </span>
                ) : null}
              </h2>
            }
            labelOrder="last"
          />
          {!d && i ? (
            <div className="my-4">
              <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
            </div>
          ) : null}
          {o ? (
            <PluginOverview plugin={plugin} />
          ) : isSkillPlugin(plugin) ? (
            <SkillResourcesTree plugin={plugin} key={plugin?.uuid} />
          ) : (
            <PluginDetailsAndSettings plugin={plugin} key={plugin?.uuid} />
          )}
        </div>
      ) : null}
    </AppDialog>
  );
}
