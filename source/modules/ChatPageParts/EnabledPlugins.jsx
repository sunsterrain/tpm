import { renderPluginsNavMenuButton } from "./EnabledPluginsViews/PluginsNavMenuButton.jsx";
import { SkillArchiveUtilitiesApi, useKeyboardShortcuts5, ChatUtilitiesApi, usePluginPresets, useEnabledPluginsMap, ol, or, handleEnabledPluginsMapPluginIDs, Locale, ChatUtilitiesSection1, PluginIconApi, HeadlessuiReact, ModularGridIconApi, ChevronDownIconApi, HeadlessuiReact5, SearchInputApi, WidthHeightView2, WidthHeightView19, Translation, HeadlessuiReact9, HeroiconsReact24Outline, SettingsGearIconApi, ChatPageView15, ConfigurableToggleSwitchApi } from "../ChatPage.jsx";
import * as React from "react";
import { PluginsNavPluginMenuItemView } from "./PluginsNavPluginMenuItemView.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginPresetDialog } from "./PluginPresetDialog.jsx";
import { PluginPresetMenuItemView } from "./PluginPresetMenuItemView.jsx";
export function EnabledPlugins({
  onOpenPluginSettings,
  allowModifyPlugins,
  hidePluginsOnMobile,
  characterAssignedPlugins,
  inactive,
  availableProviderToolIDs,
  selectedMultimodelIDs,
  getModelInfo
}) {
  let {
      allPlugins,
      activatePlugins,
      setActivatePlugins,
      readyToUsePlugins,
      userPluginSettings,
      enabledPluginsMap,
      setEnabledPluginsMap
    } = (0, SkillArchiveUtilitiesApi.f)(),
    [b, j] = (0, React.useState)(""),
    [v, w] = (0, React.useState)(enabledPluginsMap),
    y = (0, React.useRef)(null),
    [keyboardShortcuts5] = useKeyboardShortcuts5(ChatUtilitiesApi.keyboardShortcuts),
    [preset, setPreset] = (0, React.useState)(null),
    _ = (0, React.useMemo)(() => [...(0, ChatUtilitiesApi.ZL)(allPlugins, b)].sort((e, t) => Number(!!t.internalPlugin) - Number(!!e.internalPlugin)), [allPlugins, b]),
    O = (0, React.useMemo)(() => _.filter(e => v[e.id]?.enabled), [_, v]),
    S = (0, React.useMemo)(() => _.filter(e => !v[e.id]?.enabled), [_, v]),
    L = (0, React.useMemo)(() => S.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType), [S]),
    M = (0, React.useMemo)(() => new Set(Array.isArray(availableProviderToolIDs) ? availableProviderToolIDs.filter(Boolean) : []), [availableProviderToolIDs]),
    I = e => selectedMultimodelIDs?.length && getModelInfo && e ? selectedMultimodelIDs.map(e => getModelInfo(e)).filter(Boolean).filter(t => !(Array.isArray(t.providerTools) ? t.providerTools : []).includes(e)).map(e => e.title || e.id) : [],
    A = allPlugins.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType && I(e.providerToolID).length > 0).map(e => e.uuid),
    {
      pluginPresets,
      enabledPluginUUIDs,
      nextPresetTitle,
      savePreset,
      deletePreset,
      applyPreset,
      disableAllPlugins,
      getPresetState
    } = (({
      allPlugins: e = [],
      unavailablePluginUUIDs = []
    } = {}) => {
      let [s, setPluginPresets] = usePluginPresets([]),
        [n, i] = useEnabledPluginsMap({}),
        r = e.filter(e => !unavailablePluginUUIDs.includes(e.uuid));
      return {
        pluginPresets: s,
        enabledPluginUUIDs: ol({
          allPlugins: e,
          enabledPluginsMap: n
        }).map(e => e.uuid),
        nextPresetTitle: (e => {
          let t = new Set(e.map(e => e.title)),
            s = e.length + 1;
          for (; t.has(`Preset ${s}`);) s += 1;
          return `Preset ${s}`;
        })(s),
        savePreset: e => {
          setPluginPresets(t => t.some(t => t.id === e.id) ? t.map(t => t.id === e.id ? e : t) : [...t, e]);
        },
        deletePreset: e => {
          setPluginPresets(t => t.filter(t => t.id !== e));
        },
        applyPreset: e => {
          let t = or({
            preset: e,
            allPlugins: r
          }).map(e => e.id);
          i(e => handleEnabledPluginsMapPluginIDs({
            enabledPluginsMap: e,
            pluginIDs: t
          }));
        },
        disableAllPlugins: () => {
          i(e => handleEnabledPluginsMapPluginIDs({
            enabledPluginsMap: e,
            pluginIDs: []
          }));
        },
        getPresetState: t => {
          let s = or({
              preset: t,
              allPlugins: e
            }),
            a = or({
              preset: t,
              allPlugins: r
            }),
            i = 0 === s.length ? Locale.f._({
              id: "CBTBO3"
            }) : 0 === a.length ? Locale.f._({
              id: "U0O0Es"
            }) : null;
          return {
            members: s,
            disabledReason: i,
            active: (({
              preset: e,
              allPlugins: t,
              enabledPluginsMap: s
            }) => {
              let a = or({
                  preset: e,
                  allPlugins: t
                }).map(e => e.uuid),
                n = ol({
                  allPlugins: t,
                  enabledPluginsMap: s
                }).map(e => e.uuid);
              return a.length > 0 && a.length === n.length && a.every(e => n.includes(e));
            })({
              preset: t,
              allPlugins: r,
              enabledPluginsMap: n
            })
          };
        }
      };
    })({
      allPlugins,
      unavailablePluginUUIDs: A
    }),
    q = () => setPreset({
      title: nextPresetTitle,
      pluginUUIDs: enabledPluginUUIDs
    }),
    W = (0, React.useMemo)(() => {
      let e = b.trim().toLowerCase();
      return pluginPresets.filter(t => t.title.toLowerCase().includes(e));
    }, [pluginPresets, b]),
    H = (0, React.useMemo)(() => S.filter(e => "PLUGIN_TYPE_MCP" === e.pluginType || "PLUGIN_TYPE_MCP_HTTP" === e.pluginType), [S]),
    G = (0, React.useMemo)(() => S.filter(e => e.pluginType === ChatUtilitiesSection1.r), [S]),
    K = (0, React.useMemo)(() => S.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType && "PLUGIN_TYPE_MCP" !== e.pluginType && "PLUGIN_TYPE_MCP_HTTP" !== e.pluginType && e.pluginType !== ChatUtilitiesSection1.r), [S]),
    V = {
      ...ChatUtilitiesApi.keyboardShortcuts,
      ...keyboardShortcuts5
    },
    Y = e => {
      let t = e.slice(0, 3).reverse();
      return <div data-element={"enabled-plugins-indicator"} className={(0, ChatUtilitiesApi.joinClassNames)("flex items-center gap-x-1.5", inactive ? "grayscale" : "")}>
          {[<div className={"isolate flex -space-x-3"}>
              {t.map(e => {
            let t = "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType && e.providerToolID && !M.has(e.providerToolID);
            return <div data-element-id={"enabled-plugin-icon"} data-element-key={e.uuid} className={(0, ChatUtilitiesApi.joinClassNames)("p-[3px] flex items-center justify-center rounded-full bg-slate-200 ring-1 ring-white dark:bg-slate-800 dark:ring-white/10 z-10", t ? "opacity-50" : "")} key={e.uuid}>
                    {<PluginIconApi.f plugin={e} size={"extra-small"} />}
                  </div>;
          })}
            </div>, e.length > 3 && <span data-element-id={"enabled-plugins-count"} className={"leading-none dark:text-white text-slate-900 text-sm"}>
                {["+", e.length - 3]}
              </span>]}
        </div>;
    },
    J = t => {
      let s = "PLUGIN_TYPE_PROVIDER_TOOL" === t.pluginType ? I(t.providerToolID) : [];
      return <PluginsNavPluginMenuItemView plugin={t} enabledPluginsMap={enabledPluginsMap} userPluginSettings={userPluginSettings} activatePlugins={activatePlugins} onOpenPluginSettings={onOpenPluginSettings} setEnabledPluginsMap={setEnabledPluginsMap} disabled={s.length > 0} disabledReason={s.length > 0 ? Locale.f._({
        id: "bslhtr",
        values: {
          0: s.join(", ")
        }
      }) : ""} key={t.uuid} />;
    },
    Z = (characterAssignedPlugins ? Object.values(characterAssignedPlugins) : []).filter(Boolean).filter(e => e.id);
  return renderPluginsNavMenuButton({
    hidePluginsOnMobile,
    preset,
    setPreset,
    allPlugins,
    savePreset,
    deletePreset,
    activatePlugins,
    Z,
    Y,
    readyToUsePlugins,
    w,
    enabledPluginsMap,
    y,
    allowModifyPlugins,
    b,
    j,
    enabledPluginUUIDs,
    disableAllPlugins,
    q,
    pluginPresets,
    W,
    getPresetState,
    applyPreset,
    O,
    J,
    K,
    H,
    G,
    L,
    _,
    inactive,
    onOpenPluginSettings,
    V,
    setActivatePlugins
  });
}
