import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useEnabledPluginsMap4, ChatRuntimeContextApi, ChatUtilitiesApi, DialogApi, ConfigurableToggleSwitchApi, PluginIconApi, ChatStorageSection1, FeatureUpgradeNoticeApi, PluginOAuthCredentialsFormSection1, ChatUtilitiesSection1, SkillResourcesTreeApi, PluginDetailsAndSettingsApi } from "../ChatPage.jsx";
import * as React from "react";
export function PluginsDialogView({
  open,
  setOpen,
  plugin
}) {
  let [enabledPluginsMap4, setEnabledPluginsMap4] = useEnabledPluginsMap4({}),
    [i, r] = (0, React.useState)(false),
    l = (0, ChatRuntimeContextApi.s)(),
    o = plugin?.internalPlugin && !plugin.userSettings?.length,
    d = (0, ChatUtilitiesApi.Al)(plugin, l.userCanUse("unlimitedPlugins"));
  return <DialogApi.f data-element-id={"plugins-dialog"} max={true} open={open} setOpen={setOpen} showCloseButton={false} position={"top"}>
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
                      {<PluginIconApi.f size={"medium"} plugin={plugin} />}
                    </span>, <span className={"min-w-0 break-words"}>{plugin?.title}</span>, (0, ChatStorageSection1.f)(plugin).find(e => "mcp" === e.implementationType) ? <span className={"bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-medium px-1.5 py-0.5 rounded-full"}>
                        {"MCP"}
                      </span> : null]}
                </h2>} labelOrder={"last"} />, !d && i ? <div className={"my-4"}>
                {<FeatureUpgradeNoticeApi.f name={`"${plugin.title}" plugin`} />}
              </div> : null, o ? <PluginOAuthCredentialsFormSection1.f plugin={plugin} /> : (0, ChatUtilitiesSection1.Z)(plugin) ? <SkillResourcesTreeApi.f plugin={plugin} key={plugin?.uuid} /> : <PluginDetailsAndSettingsApi.f plugin={plugin} key={plugin?.uuid} />]}
        </div> : null}
    </DialogApi.f>;
}
