import { SparkleHexagonIcon } from "../icons/SparkleHexagonIcon.jsx";
import { ModelContextProtocolIcon } from "../icons/ModelContextProtocolIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { PluginsManagerStoreTab } from "./PluginManagerViews/PluginsManagerStoreTab.jsx";
import { PluginsManagerBackButton } from "./PluginManagerViews/PluginsManagerBackButton.jsx";
import {
  useEnabledPluginsMap,
  useDeletedPluginIDs,
  useUserPluginSettings,
} from "../Plugins.jsx";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.jsx";
import { AppsIcon } from "../icons/ProhibitedAndGridIcons.jsx";
import { SIGN_IN_REQUIRED_CODE } from "../agents/SkillArchiveUtilities.jsx";
import BuiltInPluginCatalog from "../data/BuiltInPluginCatalog.jsx";
import {
  deleteSkillPluginBlobs,
  deleteSkillPluginBlobsForPlugins,
} from "../ModelResponse.jsx";
import { PLUGIN_TYPE_SKILL } from "../ChatUtilities.jsx";
import {
  filterByTitleOrDescription,
  isWideViewport,
} from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { useSession } from "../Session.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { InstalledPluginsHook } from "../plugins/InstalledPluginsHook.jsx";
import { UserMcpConnectionsHook } from "../plugins/UserMcpConnectionsHook.jsx";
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
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync,
}) {
  let [items, callback] = UserMcpConnectionsHook(),
    [value, callback2] = InstalledPluginsHook(null),
    [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({}),
    [selectedUUID, setSelectedUUID] = React.useState(null),
    [isEditMode, setIsEditMode] = React.useState(false),
    [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]),
    [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({}),
    chatRuntimeContext = useChatRuntimeContext(),
    { chatFeatures } = chatRuntimeContext.serverHostConfig || {},
    { scheduleSync } = useSession(),
    { allPlugins, installBuiltInPlugins } = SkillArchiveUtilities(),
    managed =
      chatRuntimeContext?.serverHostConfig?.managed &&
      !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey,
    [text, setText] = React.useState(""),
    [isBulkActionMode, setIsBulkActionMode] = React.useState(false),
    [state, setState] = React.useState(new Set()),
    [flag, setFlag] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    items2 = React.useMemo(
      () =>
        filterByTitleOrDescription(allPlugins, text).sort((left, right) => {
          let amount =
            Number(!!right.internalPlugin) - Number(!!left.internalPlugin);
          if (amount) return amount;
          let number = left.createdAt ? new Date(left.createdAt).getTime() : 0;
          return (
            (right.createdAt ? new Date(right.createdAt).getTime() : 0) - number
          );
        }),
      [allPlugins, text],
    ),
    value2 = React.useMemo(
      () =>
        items2.filter(
          (item) => "PLUGIN_TYPE_PROVIDER_TOOL" === item.pluginType,
        ),
      [items2],
    ),
    value3 = React.useMemo(
      () =>
        items2.filter(
          (item) =>
            "PLUGIN_TYPE_MCP" === item.pluginType ||
            "PLUGIN_TYPE_MCP_HTTP" === item.pluginType,
        ),
      [items2],
    ),
    value4 = React.useMemo(
      () => items2.filter((item) => item.pluginType === PLUGIN_TYPE_SKILL),
      [items2],
    ),
    el = React.useMemo(
      () =>
        items2.filter(
          (item) =>
            "PLUGIN_TYPE_PROVIDER_TOOL" !== item.pluginType &&
            "PLUGIN_TYPE_MCP" !== item.pluginType &&
            "PLUGIN_TYPE_MCP_HTTP" !== item.pluginType &&
            item.pluginType !== PLUGIN_TYPE_SKILL,
        ),
      [items2],
    );
  React.useEffect(() => {
    preSelectedPlugin &&
      allPlugins.find(
        (allPlugin) => allPlugin.uuid === preSelectedPlugin.uuid,
      ) &&
      setSelectedUUID(preSelectedPlugin.uuid);
  }, [preSelectedPlugin, allPlugins]);
  React.useEffect(() => {
    selectedUUID &&
      document.querySelector("#plugins-popup-title")?.scrollIntoView({
        behavior: "smooth",
      });
  }, [selectedUUID]);
  MountEffectHook(() => {
    isWideViewport() && showPluginsStore && setSelectedUUID("STORE");
  });
  let helper = async () => {
      setFlag2(true);
      try {
        found &&
          (await deleteSkillPluginBlobs({
            plugin: found,
          }));
        callback((items3) => items3.filter((item) => item.id !== selectedUUID));
        callback2((items3) =>
          items3.filter((item) => item.uuid !== selectedUUID),
        );
        if (found?.id || found?.uuid) {
          setUserPluginSettings((previousUserPluginSettings = {}) => {
            let result = {
              ...previousUserPluginSettings,
            };
            [found.id, found.uuid].filter(Boolean).forEach((item) => {
              delete result[item];
            });
            return result;
          });
          setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
            let result = {
              ...previousEnabledPluginsMap,
            };
            [found.id, found.uuid].filter(Boolean).forEach((item) => {
              delete result[item];
            });
            return result;
          });
        }
        setDeletedPluginIDs((previousDeletedPluginIDs = []) => [
          ...previousDeletedPluginIDs,
          selectedUUID,
        ]);
        callback3();
        setIsEditMode(false);
        scheduleSync();
      } finally {
        setFlag2(false);
      }
    },
    found = allPlugins.find((allPlugin) => allPlugin.uuid === selectedUUID),
    Component = async (props, value5 = {}) => {
      let {
          openSettings = false,
          onSignInRequired,
          throwOnError = false,
        } = value5,
        length = BuiltInPluginCatalog.filter(
          (item) =>
            props.includes(item.uuid) && item.pluginType === PLUGIN_TYPE_SKILL,
        ).length,
        value6 =
          length > 0
            ? toast.loading(
                length > 1
                  ? i18n._({
                      id: "_Lm3RO",
                      values: {
                        skillCount: length,
                      },
                    })
                  : i18n._({
                      id: "ETSnTt",
                    }),
              )
            : null,
        items3 = [];
      try {
        items3 = await installBuiltInPlugins(props);
      } catch (error) {
        console.error("Failed to install plugin", error);
        (({
          error: error2,
          loadingToastID,
          onSignInRequired: onSignInRequired2,
        }) => {
          let userMessage =
            error2?.userMessage ||
            error2?.message ||
            i18n._({
              id: "ruPS0I",
            });
          if (
            error2?.code !== SIGN_IN_REQUIRED_CODE ||
            "function" != typeof onSignInRequired2
          )
            return loadingToastID
              ? toast.error(userMessage, {
                  id: loadingToastID,
                })
              : toast.error(userMessage);
          let value7 = loadingToastID || "skill-install-sign-in-required";
          toast.error(
            <Stack layout="column" align="start" gap="3">
              <div>{userMessage}</div>
              <Button
                data-element-id="plugins-manager-skill-sign-in-button"
                type="button"
                onClick={() => {
                  toast.dismiss(value7);
                  onSignInRequired2();
                }}
                rounded="lg"
                className="bg-white/95"
                padding="cozy"
                scale="sm"
                weight="semibold"
                extraClassName="text-red-700 hover:bg-white"
              >
                <Trans id="ODLze2" />
              </Button>
            </Stack>,
            {
              id: value7,
              duration: 1e4,
            },
          );
        })({
          error,
          loadingToastID: value6,
          onSignInRequired,
        });
        if (throwOnError) throw error;
        return;
      }
      value6 &&
        toast.success(
          length > 1
            ? i18n._({
                id: "kTdqlS",
                values: {
                  skillCount: length,
                },
              })
            : i18n._({
                id: "eoMfA7",
              }),
          {
            id: value6,
          },
        );
      openSettings && 1 === items3.length && setSelectedUUID(items3[0].uuid);
      scheduleSync();
    },
    callback3 = () => {
      isWideViewport() ? setSelectedUUID("STORE") : setSelectedUUID(null);
    },
    helper2 = (value5) => items.find((item) => item.id === value5),
    helper3 = (value5) => {
      setState((previousState) => {
        let set = new Set(previousState);
        set.has(value5) ? set.delete(value5) : set.add(value5);
        return set;
      });
    },
    filtered = items2.filter(
      (item) => "PLUGIN_TYPE_PROVIDER_TOOL" !== item.pluginType,
    ),
    helper4 = async () => {
      setFlag2(true);
      try {
        let array = Array.from(state),
          filtered2 = allPlugins.filter(
            (allPlugin) =>
              array.includes(allPlugin.uuid) &&
              !allPlugin.internalPlugin &&
              "PLUGIN_TYPE_PROVIDER_TOOL" !== allPlugin.pluginType,
          ),
          mapped = filtered2.map((item) => item.uuid);
        await deleteSkillPluginBlobsForPlugins({
          plugins: filtered2,
        });
        callback((items3) =>
          items3.filter((item) => !mapped.includes(item.id)),
        );
        callback2((items3) =>
          items3.filter((item) => !mapped.includes(item.uuid)),
        );
        setUserPluginSettings((previousUserPluginSettings = {}) => {
          let result = {
            ...previousUserPluginSettings,
          };
          filtered2.forEach((item) => {
            [item.id, item.uuid].filter(Boolean).forEach((item2) => {
              delete result[item2];
            });
          });
          return result;
        });
        setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
          let result = {
            ...previousEnabledPluginsMap,
          };
          filtered2.forEach((item) => {
            [item.id, item.uuid].filter(Boolean).forEach((item2) => {
              delete result[item2];
            });
          });
          return result;
        });
        setDeletedPluginIDs((previousDeletedPluginIDs = []) => [
          ...previousDeletedPluginIDs,
          ...mapped,
        ]);
        callback4();
        scheduleSync();
      } finally {
        setFlag2(false);
      }
    },
    callback4 = () => {
      setIsBulkActionMode(false);
      setState(new Set());
    },
    items4 = [
      {
        id: "STORE",
        title: i18n._({
          id: "ohUJJM",
        }),
        icon: <AppsIcon className="w-4 h-4" />,
      },
      {
        id: "MCP_STORE",
        title: i18n._({
          id: "-45XiS",
        }),
        icon: <ModelContextProtocolIcon className="w-4 h-4" />,
      },
      {
        id: "SKILL_STORE",
        title: i18n._({
          id: "PCSkw2",
        }),
        icon: <SparkleHexagonIcon className="w-4 h-4" />,
      },
    ];
  return (
    <Stack
      layout="row"
      align="start"
      justify="start"
      gap="6"
      className="flex-col"
      responsiveRow
      extraClassName="sm:flex-1 sm:min-h-0"
    >
      <PluginsManagerStoreTab
        selectedUUID={selectedUUID}
        preSelectedPlugin={preSelectedPlugin}
        isEditMode={isEditMode}
        showPluginsStore={showPluginsStore}
        ek={items4}
        setSelectedUUID={setSelectedUUID}
        Y={text}
        H={setText}
        setIsBulkActionMode={setIsBulkActionMode}
        isBulkActionMode={isBulkActionMode}
        ef={filtered}
        G={state}
        B={setState}
        allPlugins={allPlugins}
        setEnabledPluginsMap={setEnabledPluginsMap}
        ew={callback4}
        scheduleSync={scheduleSync}
        z={managed}
        W={flag2}
        ej={helper4}
        ee={items2}
        el={el}
        enabledPluginsMap={enabledPluginsMap}
        ec={helper2}
        userPluginSettings={userPluginSettings}
        eu={helper3}
        es={value3}
        ea={value4}
        et={value2}
      />
      <PluginsManagerBackButton
        selectedUUID={selectedUUID}
        isEditMode={isEditMode}
        preSelectedPlugin={preSelectedPlugin}
        ed={callback3}
        showPluginsStore={showPluginsStore}
        er={Component}
        allPlugins={allPlugins}
        setSelectedUUID={setSelectedUUID}
        onCreatePlugin={onCreatePlugin}
        onImportPlugin={onImportPlugin}
        X={setIsOpen}
        onLoginCloudSync={onLoginCloudSync}
        h={callback}
        en={found}
        f={callback2}
        setIsEditMode={setIsEditMode}
        scheduleSync={scheduleSync}
        enabledPluginsMap={enabledPluginsMap}
        E={chatRuntimeContext}
        V={setFlag}
        setEnabledPluginsMap={setEnabledPluginsMap}
        chatFeatures={chatFeatures}
        onShare={onShare}
        W={flag2}
        ei={helper}
        q={flag}
      />
      <SkillArchiveUploader
        open={isOpen}
        setOpen={setIsOpen}
        onInstalled={(event) => setSelectedUUID(event.uuid)}
      />
    </Stack>
  );
}
