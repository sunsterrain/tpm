import { renderPluginsNavMenuButton } from "./EnabledPluginsViews/PluginsNavMenuButton.jsx";
import {
  useKeyboardShortcuts5,
  usePluginPresets,
  useEnabledPluginsMap,
  getEnabledPlugins,
  getPresetPlugins,
  handleEnabledPluginsMapPluginIDs,
} from "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { PLUGIN_TYPE_SKILL } from "../ChatUtilities.jsx";
import {
  keyboardShortcuts,
  filterByTitleOrDescription,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { i18n } from "@lingui/core";
import * as React from "react";
import { PluginsNavPluginMenuItemView } from "./PluginsNavPluginMenuItemView.jsx";
import "react/jsx-runtime";
import "./PluginPresetDialog.jsx";
import "./PluginPresetMenuItemView.jsx";
export function EnabledPlugins({
  onOpenPluginSettings,
  allowModifyPlugins,
  hidePluginsOnMobile,
  characterAssignedPlugins,
  inactive,
  availableProviderToolIDs,
  selectedMultimodelIDs,
  getModelInfo,
}) {
  let {
      allPlugins,
      activatePlugins,
      setActivatePlugins,
      readyToUsePlugins,
      userPluginSettings,
      enabledPluginsMap,
      setEnabledPluginsMap,
    } = SkillArchiveUtilities(),
    [b, j] = React.useState(""),
    [v, w] = React.useState(enabledPluginsMap),
    y = React.useRef(null),
    [keyboardShortcuts5] = useKeyboardShortcuts5(keyboardShortcuts),
    [preset, setPreset] = React.useState(null),
    _ = React.useMemo(
      () =>
        [...filterByTitleOrDescription(allPlugins, b)].sort(
          (e, t) => Number(!!t.internalPlugin) - Number(!!e.internalPlugin),
        ),
      [allPlugins, b],
    ),
    O = React.useMemo(() => _.filter((e) => v[e.id]?.enabled), [_, v]),
    S = React.useMemo(() => _.filter((e) => !v[e.id]?.enabled), [_, v]),
    L = React.useMemo(
      () => S.filter((e) => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType),
      [S],
    ),
    M = React.useMemo(
      () =>
        new Set(
          Array.isArray(availableProviderToolIDs)
            ? availableProviderToolIDs.filter(Boolean)
            : [],
        ),
      [availableProviderToolIDs],
    ),
    I = (e) =>
      selectedMultimodelIDs?.length && getModelInfo && e
        ? selectedMultimodelIDs
            .map((e) => getModelInfo(e))
            .filter(Boolean)
            .filter(
              (t) =>
                !(
                  Array.isArray(t.providerTools) ? t.providerTools : []
                ).includes(e),
            )
            .map((e) => e.title || e.id)
        : [],
    A = allPlugins
      .filter(
        (e) =>
          "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType &&
          I(e.providerToolID).length > 0,
      )
      .map((e) => e.uuid),
    {
      pluginPresets,
      enabledPluginUUIDs,
      nextPresetTitle,
      savePreset,
      deletePreset,
      applyPreset,
      disableAllPlugins,
      getPresetState,
    } = (({ allPlugins: e = [], unavailablePluginUUIDs = [] } = {}) => {
      let [s, setPluginPresets] = usePluginPresets([]),
        [n, i] = useEnabledPluginsMap({}),
        r = e.filter((e) => !unavailablePluginUUIDs.includes(e.uuid));
      return {
        pluginPresets: s,
        enabledPluginUUIDs: getEnabledPlugins({
          allPlugins: e,
          enabledPluginsMap: n,
        }).map((e) => e.uuid),
        nextPresetTitle: ((e) => {
          let t = new Set(e.map((e) => e.title)),
            s = e.length + 1;
          for (; t.has(`Preset ${s}`); ) s += 1;
          return `Preset ${s}`;
        })(s),
        savePreset: (e) => {
          setPluginPresets((t) =>
            t.some((t) => t.id === e.id)
              ? t.map((t) => (t.id === e.id ? e : t))
              : [...t, e],
          );
        },
        deletePreset: (e) => {
          setPluginPresets((t) => t.filter((t) => t.id !== e));
        },
        applyPreset: (e) => {
          let t = getPresetPlugins({
            preset: e,
            allPlugins: r,
          }).map((e) => e.id);
          i((e) =>
            handleEnabledPluginsMapPluginIDs({
              enabledPluginsMap: e,
              pluginIDs: t,
            }),
          );
        },
        disableAllPlugins: () => {
          i((e) =>
            handleEnabledPluginsMapPluginIDs({
              enabledPluginsMap: e,
              pluginIDs: [],
            }),
          );
        },
        getPresetState: (t) => {
          let s = getPresetPlugins({
              preset: t,
              allPlugins: e,
            }),
            a = getPresetPlugins({
              preset: t,
              allPlugins: r,
            }),
            i =
              0 === s.length
                ? i18n._({
                    id: "CBTBO3",
                  })
                : 0 === a.length
                  ? i18n._({
                      id: "U0O0Es",
                    })
                  : null;
          return {
            members: s,
            disabledReason: i,
            active: (({ preset: e, allPlugins: t, enabledPluginsMap: s }) => {
              let a = getPresetPlugins({
                  preset: e,
                  allPlugins: t,
                }).map((e) => e.uuid),
                n = getEnabledPlugins({
                  allPlugins: t,
                  enabledPluginsMap: s,
                }).map((e) => e.uuid);
              return (
                a.length > 0 &&
                a.length === n.length &&
                a.every((e) => n.includes(e))
              );
            })({
              preset: t,
              allPlugins: r,
              enabledPluginsMap: n,
            }),
          };
        },
      };
    })({
      allPlugins,
      unavailablePluginUUIDs: A,
    }),
    q = () =>
      setPreset({
        title: nextPresetTitle,
        pluginUUIDs: enabledPluginUUIDs,
      }),
    W = React.useMemo(() => {
      let e = b.trim().toLowerCase();
      return pluginPresets.filter((t) => t.title.toLowerCase().includes(e));
    }, [pluginPresets, b]),
    H = React.useMemo(
      () =>
        S.filter(
          (e) =>
            "PLUGIN_TYPE_MCP" === e.pluginType ||
            "PLUGIN_TYPE_MCP_HTTP" === e.pluginType,
        ),
      [S],
    ),
    G = React.useMemo(
      () => S.filter((e) => e.pluginType === PLUGIN_TYPE_SKILL),
      [S],
    ),
    K = React.useMemo(
      () =>
        S.filter(
          (e) =>
            "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType &&
            "PLUGIN_TYPE_MCP" !== e.pluginType &&
            "PLUGIN_TYPE_MCP_HTTP" !== e.pluginType &&
            e.pluginType !== PLUGIN_TYPE_SKILL,
        ),
      [S],
    ),
    V = {
      ...keyboardShortcuts,
      ...keyboardShortcuts5,
    },
    Y = (e) => {
      let t = e.slice(0, 3).reverse();
      return (
        <div
          data-element="enabled-plugins-indicator"
          className={joinClassNames(
            "flex items-center gap-x-1.5",
            inactive ? "grayscale" : "",
          )}
        >
          <div className="isolate flex -space-x-3">
            {t.map((e) => {
              let t =
                "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType &&
                e.providerToolID &&
                !M.has(e.providerToolID);
              return (
                <div
                  data-element-id="enabled-plugin-icon"
                  data-element-key={e.uuid}
                  className={joinClassNames(
                    "p-[3px] flex items-center justify-center rounded-full bg-slate-200 ring-1 ring-white dark:bg-slate-800 dark:ring-white/10 z-10",
                    t ? "opacity-50" : "",
                  )}
                  key={e.uuid}
                >
                  <PluginIcon plugin={e} size="extra-small" />
                </div>
              );
            })}
          </div>
          {e.length > 3 && (
            <span
              data-element-id="enabled-plugins-count"
              className="leading-none dark:text-white text-slate-900 text-sm"
            >
              +{e.length - 3}
            </span>
          )}
        </div>
      );
    },
    J = (t) => {
      let s =
        "PLUGIN_TYPE_PROVIDER_TOOL" === t.pluginType ? I(t.providerToolID) : [];
      return (
        <PluginsNavPluginMenuItemView
          plugin={t}
          enabledPluginsMap={enabledPluginsMap}
          userPluginSettings={userPluginSettings}
          activatePlugins={activatePlugins}
          onOpenPluginSettings={onOpenPluginSettings}
          setEnabledPluginsMap={setEnabledPluginsMap}
          disabled={s.length > 0}
          disabledReason={
            s.length > 0
              ? i18n._({
                  id: "bslhtr",
                  values: {
                    0: s.join(", "),
                  },
                })
              : ""
          }
          key={t.uuid}
        />
      );
    },
    Z = (
      characterAssignedPlugins ? Object.values(characterAssignedPlugins) : []
    )
      .filter(Boolean)
      .filter((e) => e.id);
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
    setActivatePlugins,
  });
}
