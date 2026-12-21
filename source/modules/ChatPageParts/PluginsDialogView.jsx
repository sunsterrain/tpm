import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useEnabledPluginsMap4 } from "../ChatPage.jsx";
import { PluginDetailsAndSettings_f } from "../plugins/PluginDetailsAndSettings.jsx";
import { SkillResourcesTree_f } from "../agents/SkillResourcesTree.jsx";
import { Z as ChatUtilities_Z } from "../ChatUtilities.jsx";
import { PluginOAuthCredentialsForm_f2 } from "../plugins/PluginOAuthCredentialsForm.jsx";
import { FeatureUpgradeNotice_f } from "../account/FeatureUpgradeNotice.jsx";
import { ChatStorage_f9 } from "../ChatStorage.jsx";
import { PluginIcon_f } from "../plugins/PluginIcon.jsx";
import { Dialog_f } from "../Dialog.jsx";
import { Al as ChatUtilities_Al } from "../ChatUtilities.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import * as React from "react";
export function PluginsDialogView({
  open,
  setOpen,
  plugin
}) {
  let [enabledPluginsMap4, setEnabledPluginsMap4] = useEnabledPluginsMap4({}),
    [i, r] = React.useState(false),
    l = ChatRuntimeContext_s(),
    o = plugin?.internalPlugin && !plugin.userSettings?.length,
    d = ChatUtilities_Al(plugin, l.userCanUse("unlimitedPlugins"));
  return <Dialog_f data-element-id={"plugins-dialog"} max={true} open={open} setOpen={setOpen} showCloseButton={false} position={"top"}>
      {plugin ? <div>
          {[<ConfigurableToggleSwitch data-element-id={"plugins-dialog-enable-toggle"} className={o ? "mb-4" : void 0} allowShrink={true} enabled={!!enabledPluginsMap4[plugin.id]?.enabled} setEnabled={e => {
        !d && e ? r(true) : (r(false), setEnabledPluginsMap4(t => ({
          ...t,
          [plugin.id]: {
            enabled: e
          }
        })));
      }} label={<h2 className={"min-w-0 text-2xl font-semibold flex items-center justify-start gap-2"}>
                  {[<span className={"w-8 h-8 shrink-0 flex items-center justify-center"}>
                      {<PluginIcon_f size={"medium"} plugin={plugin} />}
                    </span>, <span className={"min-w-0 break-words"}>{plugin?.title}</span>, ChatStorage_f9(plugin).find(e => "mcp" === e.implementationType) ? <span className={"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-medium px-1.5 py-0.5 rounded-full"}>
                        {"MCP"}
                      </span> : null]}
                </h2>} labelOrder={"last"} />, !d && i ? <div className={"my-4"}>
                {<FeatureUpgradeNotice_f name={`"${plugin.title}" plugin`} />}
              </div> : null, o ? <PluginOAuthCredentialsForm_f2 plugin={plugin} /> : ChatUtilities_Z(plugin) ? <SkillResourcesTree_f plugin={plugin} key={plugin?.uuid} /> : <PluginDetailsAndSettings_f plugin={plugin} key={plugin?.uuid} />]}
        </div> : null}
    </Dialog_f>;
}
