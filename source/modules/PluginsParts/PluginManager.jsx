import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { ModelContextProtocolIcon } from "../icons/ModelContextProtocolIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { renderPluginsManagerStoreTab } from "./PluginManagerViews/PluginsManagerStoreTab.jsx";
import { renderPluginsManagerBackButton } from "./PluginManagerViews/PluginsManagerBackButton.jsx";
import { useEnabledPluginsMap, useDeletedPluginIDs, useUserPluginSettings } from "../Plugins.jsx";
import { SkillArchiveUploader_f } from "../agents/SkillArchiveUploader.jsx";
import { ProhibitedAndGridIcons_f2 } from "../icons/ProhibitedAndGridIcons.jsx";
import { h as SkillArchiveUtilities_h } from "../agents/SkillArchiveUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import { deleteSkillPluginBlobs, deleteSkillPluginBlobsForPlugins } from "../ModelResponse.jsx";
import { r as ChatUtilities_r } from "../ChatUtilities.jsx";
import { ZL as ChatUtilities_ZL, isWideViewport } from "../ChatUtilities.jsx";
import { SkillArchiveUtilities_f } from "../agents/SkillArchiveUtilities.jsx";
import { Session_S } from "../Session.jsx";
import { ChatRuntimeContext_s } from "../chat/ChatRuntimeContext.jsx";
import { InstalledPluginsHook_f } from "../plugins/InstalledPluginsHook.jsx";
import { UserMcpConnectionsHook_f } from "../plugins/UserMcpConnectionsHook.jsx";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import "react/jsx-runtime";
import "./PluginsListItemView.jsx";
import "./PluginsStoreSelectMultipleButtonView.jsx";
import "./SkillsStoreSelectMultipleButtonView.jsx";
import "./McpStore.jsx";
import "./PluginEditor.jsx";
export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync
}) {
  let [p, h] = UserMcpConnectionsHook_f(),
    [g, f] = InstalledPluginsHook_f(null),
    [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
    [selectedUUID, setSelectedUUID] = React.useState(null),
    [isEditMode, setIsEditMode] = React.useState(false),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    E = ChatRuntimeContext_s(),
    {
      chatFeatures
    } = E.serverHostConfig || {},
    {
      scheduleSync
    } = Session_S(),
    {
      allPlugins,
      installBuiltInPlugins
    } = SkillArchiveUtilities_f(),
    z = E?.serverHostConfig?.managed && !E?.serverHostConfig?.allowUserAPIKey,
    [Y, H] = React.useState(""),
    [isBulkActionMode, setIsBulkActionMode] = React.useState(false),
    [G, B] = React.useState(new Set()),
    [q, V] = React.useState(false),
    [Q, X] = React.useState(false),
    [W, $] = React.useState(false),
    ee = React.useMemo(() => ChatUtilities_ZL(allPlugins, Y).sort((e, t) => {
      let s = Number(!!t.internalPlugin) - Number(!!e.internalPlugin);
      if (s) return s;
      let a = e.createdAt ? new Date(e.createdAt).getTime() : 0;
      return (t.createdAt ? new Date(t.createdAt).getTime() : 0) - a;
    }), [allPlugins, Y]),
    et = React.useMemo(() => ee.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" === e.pluginType), [ee]),
    es = React.useMemo(() => ee.filter(e => "PLUGIN_TYPE_MCP" === e.pluginType || "PLUGIN_TYPE_MCP_HTTP" === e.pluginType), [ee]),
    ea = React.useMemo(() => ee.filter(e => e.pluginType === ChatUtilities_r), [ee]),
    el = React.useMemo(() => ee.filter(e => "PLUGIN_TYPE_PROVIDER_TOOL" !== e.pluginType && "PLUGIN_TYPE_MCP" !== e.pluginType && "PLUGIN_TYPE_MCP_HTTP" !== e.pluginType && e.pluginType !== ChatUtilities_r), [ee]);
  React.useEffect(() => {
    preSelectedPlugin && allPlugins.find(e => e.uuid === preSelectedPlugin.uuid) && setSelectedUUID(preSelectedPlugin.uuid);
  }, [preSelectedPlugin, allPlugins]), React.useEffect(() => {
    selectedUUID && document.querySelector("#plugins-popup-title")?.scrollIntoView({
      behavior: "smooth"
    });
  }, [selectedUUID]), MountEffectHook(() => {
    isWideViewport() && showPluginsStore && setSelectedUUID("STORE");
  });
  let ei = async () => {
      $(true);
      try {
        en && (await deleteSkillPluginBlobs({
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
        d = BuiltInPluginCatalog.filter(t => e.includes(t.uuid) && t.pluginType === ChatUtilities_r).length,
        o = d > 0 ? toast.loading(d > 1 ? i18n._({
          id: "_Lm3RO",
          values: {
            skillCount: d
          }
        }) : i18n._({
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
          let n = e?.userMessage || e?.message || i18n._({
            id: "ruPS0I"
          });
          if (e?.code !== SkillArchiveUtilities_h || "function" != typeof i) return loadingToastID ? toast.error(n, {
            id: loadingToastID
          }) : toast.error(n);
          let r = loadingToastID || "skill-install-sign-in-required";
          toast.error(<div className={"flex flex-col items-start gap-3"}>
                {[<div>{n}</div>, <button data-element-id={"plugins-manager-skill-sign-in-button"} type={"button"} onClick={() => {
              toast.dismiss(r), i();
            }} className={"rounded-lg bg-white/95 px-3 py-2 text-sm font-semibold text-red-700 hover:bg-white"}>
                    {<Trans id={"ODLze2"} />}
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
      o && toast.success(d > 1 ? i18n._({
        id: "kTdqlS",
        values: {
          skillCount: d
        }
      }) : i18n._({
        id: "eoMfA7"
      }), {
        id: o
      }), openSettings && 1 === c.length && setSelectedUUID(c[0].uuid), scheduleSync();
    },
    ed = () => {
      isWideViewport() ? setSelectedUUID("STORE") : setSelectedUUID(null);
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
        await deleteSkillPluginBlobsForPlugins({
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
      title: i18n._({
        id: "ohUJJM"
      }),
      icon: <ProhibitedAndGridIcons_f2 className={"w-4 h-4"} />
    }, {
      id: "MCP_STORE",
      title: i18n._({
        id: "-45XiS"
      }),
      icon: <ModelContextProtocolIcon className={"w-4 h-4"} />
    }, {
      id: "SKILL_STORE",
      title: i18n._({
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
    }), <SkillArchiveUploader_f open={Q} setOpen={X} onInstalled={e => setSelectedUUID(e.uuid)} />]}
    </div>;
}
