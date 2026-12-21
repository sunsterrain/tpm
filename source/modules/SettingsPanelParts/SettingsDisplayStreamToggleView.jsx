import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useStreaming, useEnhancedRendering, useCustomNumberMessagesToLoad, ChatUtilitiesApi, useEnableFloatingToolbar, useFloatingToolbarPosition, ConfigurableToggleSwitchApi, LinguiCore, LinguiReact } from "../SettingsPanel.jsx";
export function SettingsDisplayStreamToggleView() {
  let [streaming, setStreaming] = useStreaming(true),
    [enhancedRendering, setEnhancedRendering] = useEnhancedRendering(true),
    [customNumberMessagesToLoad, setCustomNumberMessagesToLoad] = useCustomNumberMessagesToLoad(ChatUtilitiesApi.VI),
    [enableFloatingToolbar, setEnableFloatingToolbar] = useEnableFloatingToolbar(true),
    [floatingToolbarPosition, setFloatingToolbarPosition] = useFloatingToolbarPosition("top");
  return <div>
      {<div className={"space-y-4"}>
          {[<ConfigurableToggleSwitch data-element-id={"settings-display-stream-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "3mDv0d"
      })} description={LinguiCore.f._({
        id: "bW1s55"
      })} enabled={streaming} setEnabled={e => {
        setStreaming(e);
      }} />, <ConfigurableToggleSwitch data-element-id={"settings-display-enhanced-rendering-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "VpzoaI"
      })} description={LinguiCore.f._({
        id: "9fh6AG"
      })} enabled={enhancedRendering} setEnabled={e => {
        setEnhancedRendering(e);
      }} />, <ConfigurableToggleSwitch data-element-id={"settings-display-lazy-rendering-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "NeAMob"
      })} description={LinguiCore.f._({
        id: "vYFkPp"
      })} enabled={!!parseInt(customNumberMessagesToLoad)} setEnabled={e => {
        setCustomNumberMessagesToLoad(e ? ChatUtilitiesApi.VI : 0);
      }} />, parseInt(customNumberMessagesToLoad) ? <div className={"ps-12 ms-1 space-y-1"}>
                {[<div className={"text-sm text-slate-900 dark:text-white"}>
                    {<LinguiReact.O id={"50-Rqx"} />}
                  </div>, <input data-element-id={"settings-display-messages-to-load-input"} type={"number"} min={1} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={customNumberMessagesToLoad} onChange={e => {
          setCustomNumberMessagesToLoad(e.target.value);
        }} />]}
              </div> : null, <ConfigurableToggleSwitch data-element-id={"settings-display-floating-toolbar-toggle"} labelOrder={"last"} size={"small"} labelClassName={"text-sm font-medium"} label={LinguiCore.f._({
        id: "D9LXUc"
      })} description={LinguiCore.f._({
        id: "vxMixG"
      })} enabled={enableFloatingToolbar} setEnabled={e => {
        setEnableFloatingToolbar(e);
      }} />, enableFloatingToolbar ? <div className={"ps-12 ms-1 space-y-1"}>
                {[<div className={"text-sm text-slate-900 dark:text-white"}>
                    {<LinguiReact.O id={"aVHK3q"} />}
                  </div>, <select data-element-id={"settings-display-floating-toolbar-position-select"} className={"h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"} value={floatingToolbarPosition} onChange={e => {
          setFloatingToolbarPosition(e.target.value);
        }}>
                    {[<option value={"top"}>{<LinguiReact.O id={"WWy8TN"} />}</option>, <option value={"bottom"}>{<LinguiReact.O id={"zsiX7I"} />}</option>]}
                  </select>]}
              </div> : null]}
        </div>}
    </div>;
}
