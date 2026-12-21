import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { ModelContextProtocolIcon } from "../icons/ModelContextProtocolIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderPluginsManagerStoreTab } from "./PluginManagerViews/PluginsManagerStoreTab.jsx";
import { renderPluginsManagerBackButton } from "./PluginManagerViews/PluginsManagerBackButton.jsx";
import { UserMcpConnectionsHookApi, InstalledPluginsHookApi, useEnabledPluginsMap, useDeletedPluginIDs, useUserPluginSettings, ChatRuntimeContextApi, SessionApi, SkillArchiveUtilitiesApi, ChatUtilitiesApi, ChatUtilitiesSection1, MountEffectHookApi, ModelResponseSection2, BuiltInPluginCatalogApi, ReactHotToast, LinguiCore, SkillArchiveUtilitiesSection2, LinguiReact, ProhibitedAndGridIconsSection1, ModelContextProtocolIconApi, SparkleHexagonIconApi, SearchInputApi, HeadlessuiReact2, MoreVerticalIconApi, ListLayoutIconApi, LabeledCheckboxApi, ChevronDownIconApi, CheckIconApi, ProhibitedAndGridIconsApi, ConfirmationButtonApi, TrashIconApi, SidebarIconButtonSection1, CloseIconApi, HeadlessuiReact, ThemedButtonApi, ArrowRightIconApi, UuidUtilitiesApi, ConfigurableToggleSwitchApi, PluginIconApi, ChatStorageSection1, ClockSearchAndUtilityIconsSection6, EditPencilIconApi, FeatureUpgradeNoticeApi, SkillResourcesTreeApi, PluginDetailsAndSettingsApi, SkillArchiveUploaderApi } from "../Plugins.jsx";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { PluginsListItemView } from "./PluginsListItemView.jsx";
import { PluginsStoreSelectMultipleButtonView } from "./PluginsStoreSelectMultipleButtonView.jsx";
import { SkillsStoreSelectMultipleButtonView } from "./SkillsStoreSelectMultipleButtonView.jsx";
import { McpStore } from "./McpStore.jsx";
import { PluginEditor } from "./PluginEditor.jsx";
export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync
}) {
  let [p, h] = (0, UserMcpConnectionsHookApi.f)(),
    [g, f] = (0, InstalledPluginsHookApi.f)(null),
    [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
    [selectedUUID, setSelectedUUID] = (0, React.useState)(null),
    [isEditMode, setIsEditMode] = (0, React.useState)(false),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    E = (0, ChatRuntimeContextApi.s)(),
    {
      chatFeatures
    } = E.serverHostConfig || {},
    {
      scheduleSync
    } = (0, SessionApi.S)(),
    {
      allPlugins,
      installBuiltInPlugins
    } = (0, SkillArchiveUtilitiesApi.f)(),
    z = E?.serverHostConfig?.managed && !E?.serverHostConfig?.allowUserAPIKey,
    [Y, H] = (0, React.useState)(""),
    [isBulkActionMode, setIsBulkActionMode] = (0, React.useState)(false),
    [G, B] = (0, React.useState)(new Set()),
    [q, V] = (0, React.useState)(false),
    [Q, X] = (0, React.useState)(false),
    [W, $] = (0, React.useState)(false),
    ee = (0, React.useMemo)(() => (0, ChatUtilitiesApi.ZL)(allPlugins, Y).sort((e, t) => {
      let s = Number(!!t.internalPlugin) - Number(!!e.internalPlugin);
      if (s) return s;
      let a = e.createdAt ? new Date(e.createdAt).getTime() : 0;
      return (t.createdAt ? new Date(t.createdAt).getTime() : 0) - a;
    }), [allPlugins, Y]),
    et = (0, React.useMemo)(() => ee.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType), [ee]),
    es = (0, React.useMemo)(() => ee.filter(e => "PLUGIN_TYPE_MCP" === e.pluginType || "PLUGIN_TYPE_MCP_HTTP" === e.pluginType), [ee]),
    ea = (0, React.useMemo)(() => ee.filter(e => e.pluginType === ChatUtilitiesSection1.r), [ee]),
    el = (0, React.useMemo)(() => ee.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType && "PLUGIN_TYPE_MCP" !== e.pluginType && "PLUGIN_TYPE_MCP_HTTP" !== e.pluginType && e.pluginType !== ChatUtilitiesSection1.r), [ee]);
  (0, React.useEffect)(() => {
    preSelectedPlugin && allPlugins.find(e => e.uuid === preSelectedPlugin.uuid) && setSelectedUUID(preSelectedPlugin.uuid);
  }, [preSelectedPlugin, allPlugins]), (0, React.useEffect)(() => {
    selectedUUID && document.querySelector("#plugins-popup-title")?.scrollIntoView({
      behavior: "smooth"
    });
  }, [selectedUUID]), (0, MountEffectHook)(() => {
    (0, ChatUtilitiesApi.isWideViewport)() && showPluginsStore && setSelectedUUID("STORE");
  });
  let ei = async () => {
      $(true);
      try {
        en && (await (0, ModelResponseSection2.c)({
          plugin: en
        })), h(e => e.filter(e => e.id !== selectedUUID)), f(e => e.filter(e => e.uuid !== selectedUUID)), (en?.id || en?.uuid) && (setUserPluginSettings((e = {}) => {
          let t = {
            ...e
          };
          return [en.id, en.uuid].filter(Boolean).forEach(e => {
            delete t[e];
          }), t;
        }), setEnabledPluginsMap((e = {}) => {
          let t = {
            ...e
          };
          return [en.id, en.uuid].filter(Boolean).forEach(e => {
            delete t[e];
          }), t;
        })), setDeletedPluginIDs((e = []) => [...e, selectedUUID]), ed(), setIsEditMode(false), scheduleSync();
      } finally {
        $(false);
      }
    },
    en = allPlugins.find(e => e.uuid === selectedUUID),
    er = async (e, l = {}) => {
      let {
          openSettings = false,
          onSignInRequired,
          throwOnError = false
        } = l,
        d = BuiltInPluginCatalogApi.default.filter(t => e.includes(t.uuid) && t.pluginType === ChatUtilitiesSection1.r).length,
        o = d > 0 ? ReactHotToast.U.loading(d > 1 ? LinguiCore.f._({
          id: "_Lm3RO",
          values: {
            skillCount: d
          }
        }) : LinguiCore.f._({
          id: "ETSnTt"
        })) : null,
        c = [];
      try {
        c = await installBuiltInPlugins(e);
      } catch (error) {
        if (console.error("Failed to install plugin", error), (({
          error: e,
          loadingToastID,
          onSignInRequired: i
        }) => {
          let n = e?.userMessage || e?.message || LinguiCore.f._({
            id: "ruPS0I"
          });
          if (e?.code !== SkillArchiveUtilitiesSection2.h || "function" != typeof i) return loadingToastID ? ReactHotToast.U.error(n, {
            id: loadingToastID
          }) : ReactHotToast.U.error(n);
          let r = loadingToastID || "skill-install-sign-in-required";
          ReactHotToast.U.error(<div className={"flex flex-col items-start gap-3"}>
                {[<div>{n}</div>, <button data-element-id={"plugins-manager-skill-sign-in-button"} type={"button"} onClick={() => {
              ReactHotToast.U.dismiss(r), i();
            }} className={"rounded-lg bg-white/95 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-white"}>
                    {<LinguiReact.O id={"ODLze2"} />}
                  </button>]}
              </div>, {
            id: r,
            duration: 1e4
          });
        })({
          error,
          loadingToastID: o,
          onSignInRequired
        }), throwOnError) throw error;
        return;
      }
      o && ReactHotToast.U.success(d > 1 ? LinguiCore.f._({
        id: "kTdqlS",
        values: {
          skillCount: d
        }
      }) : LinguiCore.f._({
        id: "eoMfA7"
      }), {
        id: o
      }), openSettings && 1 === c.length && setSelectedUUID(c[0].uuid), scheduleSync();
    },
    ed = () => {
      (0, ChatUtilitiesApi.isWideViewport)() ? setSelectedUUID("STORE") : setSelectedUUID(null);
    },
    ec = e => p.find(t => t.id === e),
    eu = e => {
      B(t => {
        let s = new Set(t);
        return s.has(e) ? s.delete(e) : s.add(e), s;
      });
    },
    ef = ee.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType),
    ej = async () => {
      $(true);
      try {
        let e = Array.from(G),
          t = allPlugins.filter(t => e.includes(t.uuid) && !t.internalPlugin && "PLUGIN_TYPE_PROVIDER_TOOL" !== t.pluginType),
          s = t.map(e => e.uuid);
        await (0, ModelResponseSection2.C)({
          plugins: t
        }), h(e => e.filter(e => !s.includes(e.id))), f(e => e.filter(e => !s.includes(e.uuid))), setUserPluginSettings((e = {}) => {
          let s = {
            ...e
          };
          return t.forEach(e => {
            [e.id, e.uuid].filter(Boolean).forEach(e => {
              delete s[e];
            });
          }), s;
        }), setEnabledPluginsMap((e = {}) => {
          let s = {
            ...e
          };
          return t.forEach(e => {
            [e.id, e.uuid].filter(Boolean).forEach(e => {
              delete s[e];
            });
          }), s;
        }), setDeletedPluginIDs((e = []) => [...e, ...s]), ew(), scheduleSync();
      } finally {
        $(false);
      }
    },
    ew = () => {
      setIsBulkActionMode(false), B(new Set());
    },
    ek = [{
      id: "STORE",
      title: LinguiCore.f._({
        id: "ohUJJM"
      }),
      icon: <ProhibitedAndGridIconsSection1.f className={"w-4 h-4"} />
    }, {
      id: "MCP_STORE",
      title: LinguiCore.f._({
        id: "-45XiS"
      }),
      icon: <ModelContextProtocolIcon className={"w-4 h-4"} />
    }, {
      id: "SKILL_STORE",
      title: LinguiCore.f._({
        id: "PCSkw2"
      }),
      icon: <SparkleHexagonIcon className={"w-4 h-4"} />
    }];
  return <div className={"flex items-start justify-start gap-6 flex-col sm:flex-row sm:flex-1 sm:min-h-0"}>
      {[renderPluginsManagerStoreTab({
      selectedUUID,
      preSelectedPlugin,
      isEditMode,
      showPluginsStore,
      ek,
      setSelectedUUID,
      Y,
      H,
      setIsBulkActionMode,
      isBulkActionMode,
      ef,
      G,
      B,
      allPlugins,
      setEnabledPluginsMap,
      ew,
      scheduleSync,
      z,
      W,
      ej,
      ee,
      el,
      enabledPluginsMap,
      ec,
      userPluginSettings,
      eu,
      es,
      ea,
      et
    }), renderPluginsManagerBackButton({
      selectedUUID,
      isEditMode,
      preSelectedPlugin,
      ed,
      showPluginsStore,
      er,
      allPlugins,
      setSelectedUUID,
      onCreatePlugin,
      onImportPlugin,
      X,
      onLoginCloudSync,
      h,
      en,
      f,
      setIsEditMode,
      scheduleSync,
      enabledPluginsMap,
      E,
      V,
      setEnabledPluginsMap,
      chatFeatures,
      onShare,
      W,
      ei,
      q
    }), <SkillArchiveUploaderApi.f open={Q} setOpen={X} onInstalled={e => setSelectedUUID(e.uuid)} />]}
    </div>;
}
