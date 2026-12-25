import { SparkleHexagonIcon } from "../../shared/icons/SparkleHexagonIcon.jsx";
import { ModelContextProtocolIcon } from "../../shared/icons/ModelContextProtocolIcon.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { PluginsManagerStoreTab } from "./PluginsManagerStoreTab.jsx";
import { InstalledPluginPanel } from "./InstalledPluginPanel.jsx";
import {
  useEnabledPluginsMap,
  useDeletedPluginIDs,
  useUserPluginSettings,
} from "./pluginPreferences.js";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.jsx";
import { AppsIcon } from "../../shared/icons/AppsIcon.jsx";
import { SIGN_IN_REQUIRED_CODE } from "../agents/skillArchiveUtilitiesHelpers.js";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import BuiltInPluginCatalog from "./catalog/BuiltInPluginCatalog.js";
import { deleteSkillPluginBlobs } from "../chat/generation/deleteSkillPluginBlobs.js";
import { deleteSkillPluginBlobsForPlugins } from "../chat/generation/ModelResponse.js";
import { PLUGIN_TYPE_SKILL } from "../agents/skills.js";
import { filterByTitleOrDescription } from "../../shared/utils/text.js";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useSession } from "../../services/sync/Session.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "./useInstalledPlugins.js";
import { useUserMcpConnections } from "./useUserMcpConnections.js";
import { toast } from "react-hot-toast";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useMemo, useState } from "react";
import { Column } from "../../shared/ui/Column.jsx";
import { PluginManagerColumns, PluginsManagerSkillSignInButton } from "./PluginManagerElements.jsx";

function showPluginInstallError({ error, loadingToastID, onSignInRequired }) {
  const userMessage =
    error?.userMessage ||
    error?.message ||
    i18n._({
      id: "ruPS0I" /* Failed to install. Please try again. */,
    });
  if (error?.code !== SIGN_IN_REQUIRED_CODE || typeof onSignInRequired != "function")
    return loadingToastID
      ? toast.error(userMessage, {
          id: loadingToastID,
        })
      : toast.error(userMessage);
  const toastID = loadingToastID || "skill-install-sign-in-required";
  toast.error(
    <Column align="start" gap="3">
      <div>{userMessage}</div>
      <PluginsManagerSkillSignInButton
        data-element-id="plugins-manager-skill-sign-in-button"
        type="button"
        onClick={() => {
          toast.dismiss(toastID);
          onSignInRequired();
        }}
      >
        <Trans id="ODLze2" /* Sign in to Cloud Sync */ />
      </PluginsManagerSkillSignInButton>
    </Column>,
    {
      id: toastID,
      duration: 1e4,
    },
  );
}

export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync,
}) {
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [installedPlugins, setInstalledPlugins] = useInstalledPlugins(null);
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [selectedUUID, setSelectedUUID] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [deletedPluginIDs, setDeletedPluginIDs] = useDeletedPluginIDs([]);
  const [userPluginSettings, setUserPluginSettings] = useUserPluginSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const { scheduleSync } = useSession();
  const { allPlugins, installBuiltInPlugins } = useAvailablePlugins();
  const managed =
    chatRuntimeContext?.serverHostConfig?.managed &&
    !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey;
  const [searchText, setSearchText] = useState("");
  const [isBulkActionMode, setIsBulkActionMode] = useState(false);
  const [selectedPluginIDs, setSelectedPluginIDs] = useState(new Set());
  const [showUpgradeNotice, setShowUpgradeNotice] = useState(false);
  const [isSkillArchiveUploaderOpen, setIsSkillArchiveUploaderOpen] = useState(false);
  const [isBulkUpdating, setIsBulkUpdating] = useState(false);
  const filteredPlugins = useMemo(
    () =>
      filterByTitleOrDescription(allPlugins, searchText).sort((left, right) => {
        const amount = Number(!!right.internalPlugin) - Number(!!left.internalPlugin);
        if (amount) return amount;
        const number = left.createdAt ? new Date(left.createdAt).getTime() : 0;
        return (right.createdAt ? new Date(right.createdAt).getTime() : 0) - number;
      }),
    [allPlugins, searchText],
  );
  const providerPlugins = useMemo(
    () => filteredPlugins.filter((plugin) => plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
    [filteredPlugins],
  );
  const mcpPlugins = useMemo(
    () =>
      filteredPlugins.filter(
        (plugin) =>
          plugin.pluginType === "PLUGIN_TYPE_MCP" || plugin.pluginType === "PLUGIN_TYPE_MCP_HTTP",
      ),
    [filteredPlugins],
  );
  const skillPlugins = useMemo(
    () => filteredPlugins.filter((plugin) => plugin.pluginType === PLUGIN_TYPE_SKILL),
    [filteredPlugins],
  );
  const otherPlugins = useMemo(
    () =>
      filteredPlugins.filter(
        (plugin) =>
          plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
          plugin.pluginType !== "PLUGIN_TYPE_MCP" &&
          plugin.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
          plugin.pluginType !== PLUGIN_TYPE_SKILL,
      ),
    [filteredPlugins],
  );
  useEffect(() => {
    if (preSelectedPlugin && allPlugins.find((plugin) => plugin.uuid === preSelectedPlugin.uuid)) {
      setSelectedUUID(preSelectedPlugin.uuid);
    }
  }, [preSelectedPlugin, allPlugins]);
  useEffect(() => {
    if (selectedUUID) {
      document.querySelector("#plugins-popup-title")?.scrollIntoView({
        behavior: "smooth",
      });
    }
  }, [selectedUUID]);
  useMountEffect(() => {
    if (isWideViewport() && showPluginsStore) {
      setSelectedUUID("STORE");
    }
  });
  const handleConfirmed = async () => {
    setIsBulkUpdating(true);
    try {
      if (matchingPlugin) {
        await deleteSkillPluginBlobs({
          plugin: matchingPlugin,
        });
      }
      setUserMcpConnections((previousUserMcpConnections) =>
        previousUserMcpConnections.filter(
          (previousUserMcpConnection) => previousUserMcpConnection.id !== selectedUUID,
        ),
      );
      setInstalledPlugins((previousInstalledPlugins) =>
        previousInstalledPlugins.filter(
          (previousInstalledPlugin) => previousInstalledPlugin.uuid !== selectedUUID,
        ),
      );
      if (matchingPlugin?.id || matchingPlugin?.uuid) {
        setUserPluginSettings((previousUserPluginSettings = {}) => {
          const result = {
            ...previousUserPluginSettings,
          };
          [matchingPlugin.id, matchingPlugin.uuid].filter(Boolean).forEach((item) => {
            delete result[item];
          });
          return result;
        });
        setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
          const result = {
            ...previousEnabledPluginsMap,
          };
          [matchingPlugin.id, matchingPlugin.uuid].filter(Boolean).forEach((item) => {
            delete result[item];
          });
          return result;
        });
      }
      setDeletedPluginIDs((previousDeletedPluginIDs = []) => [
        ...previousDeletedPluginIDs,
        selectedUUID,
      ]);
      returnToStore();
      setIsEditMode(false);
      scheduleSync();
    } finally {
      setIsBulkUpdating(false);
    }
  };
  const matchingPlugin = allPlugins.find((plugin) => plugin.uuid === selectedUUID);
  const installOrOpenPlugin = async (props, installOptions = {}) => {
    const { openSettings = false, onSignInRequired, throwOnError = false } = installOptions;
    const length = BuiltInPluginCatalog.filter(
      (item) => props.includes(item.uuid) && item.pluginType === PLUGIN_TYPE_SKILL,
    ).length;
    const loadingToastID =
      length > 0
        ? toast.loading(
            length > 1
              ? i18n._({
                  id: "_Lm3RO" /* Installing {skillCount} skills… */,
                  values: {
                    skillCount: length,
                  },
                })
              : i18n._({
                  id: "ETSnTt" /* Installing skill… */,
                }),
          )
        : null;
    let currentPlugins = [];
    try {
      currentPlugins = await installBuiltInPlugins(props);
    } catch (error) {
      console.error("Failed to install plugin", error);
      showPluginInstallError({
        error,
        loadingToastID,
        onSignInRequired,
      });
      if (throwOnError) throw error;
      return;
    }
    if (loadingToastID) {
      toast.success(
        length > 1
          ? i18n._({
              id: "kTdqlS" /* {skillCount} skills installed. */,
              values: {
                skillCount: length,
              },
            })
          : i18n._({
              id: "eoMfA7" /* Skill installed. */,
            }),
        {
          id: loadingToastID,
        },
      );
    }
    if (openSettings && currentPlugins.length === 1) {
      setSelectedUUID(currentPlugins[0].uuid);
    }
    scheduleSync();
  };
  const returnToStore = () => {
    if (isWideViewport()) {
      setSelectedUUID("STORE");
    } else {
      setSelectedUUID(null);
    }
  };
  const getMCPConnectionByPluginID = (id) =>
    userMcpConnections.find((userMcpConnection) => userMcpConnection.id === id);
  const handleToggleSelection = (pluginUUID) => {
    setSelectedPluginIDs((previousState) => {
      const previousStateSet = new Set(previousState);
      if (previousStateSet.has(pluginUUID)) {
        previousStateSet.delete(pluginUUID);
      } else {
        previousStateSet.add(pluginUUID);
      }
      return previousStateSet;
    });
  };
  const matchingPlugins = filteredPlugins.filter(
    (plugin) => plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
  );
  const confirmBulkUpdate = async () => {
    setIsBulkUpdating(true);
    try {
      const array = Array.from(selectedPluginIDs);
      const matchingPlugins = allPlugins.filter(
        (plugin) =>
          array.includes(plugin.uuid) &&
          !plugin.internalPlugin &&
          plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
      );
      const importedUUIDs = matchingPlugins.map((item) => item.uuid);
      await deleteSkillPluginBlobsForPlugins({
        plugins: matchingPlugins,
      });
      setUserMcpConnections((previousUserMcpConnections) =>
        previousUserMcpConnections.filter(
          (previousUserMcpConnection) => !importedUUIDs.includes(previousUserMcpConnection.id),
        ),
      );
      setInstalledPlugins((previousInstalledPlugins) =>
        previousInstalledPlugins.filter(
          (previousInstalledPlugin) => !importedUUIDs.includes(previousInstalledPlugin.uuid),
        ),
      );
      setUserPluginSettings((previousUserPluginSettings = {}) => {
        const result = {
          ...previousUserPluginSettings,
        };
        matchingPlugins.forEach((item) => {
          [item.id, item.uuid].filter(Boolean).forEach((pluginKey) => {
            delete result[pluginKey];
          });
        });
        return result;
      });
      setEnabledPluginsMap((previousEnabledPluginsMap = {}) => {
        const result = {
          ...previousEnabledPluginsMap,
        };
        matchingPlugins.forEach((item) => {
          [item.id, item.uuid].filter(Boolean).forEach((pluginKey) => {
            delete result[pluginKey];
          });
        });
        return result;
      });
      setDeletedPluginIDs((previousDeletedPluginIDs = []) => [
        ...previousDeletedPluginIDs,
        ...importedUUIDs,
      ]);
      stopBulkAction();
      scheduleSync();
    } finally {
      setIsBulkUpdating(false);
    }
  };
  const stopBulkAction = () => {
    setIsBulkActionMode(false);
    setSelectedPluginIDs(new Set());
  };
  const tabs = [
    {
      id: "STORE",
      title: i18n._({
        id: "ohUJJM" /* Plugins */,
      }),
      icon: <AppsIcon className="w-4 h-4" />,
    },
    {
      id: "MCP_STORE",
      title: i18n._({
        id: "-45XiS" /* MCPs */,
      }),
      icon: <ModelContextProtocolIcon className="w-4 h-4" />,
    },
    {
      id: "SKILL_STORE",
      title: i18n._({
        id: "PCSkw2" /* Skills */,
      }),
      icon: <SparkleHexagonIcon className="w-4 h-4" />,
    },
  ];
  return (
    <PluginManagerColumns>
      <PluginsManagerStoreTab
        selectedUUID={selectedUUID}
        preSelectedPlugin={preSelectedPlugin}
        isEditMode={isEditMode}
        showPluginsStore={showPluginsStore}
        tabs={tabs}
        setSelectedUUID={setSelectedUUID}
        searchText={searchText}
        setSearchText={setSearchText}
        setIsBulkActionMode={setIsBulkActionMode}
        isBulkActionMode={isBulkActionMode}
        filtered={matchingPlugins}
        selectedPluginIDs={selectedPluginIDs}
        setSelectedPluginIDs={setSelectedPluginIDs}
        allPlugins={allPlugins}
        setEnabledPluginsMap={setEnabledPluginsMap}
        stopBulkAction={stopBulkAction}
        scheduleSync={scheduleSync}
        managed={managed}
        isBulkUpdating={isBulkUpdating}
        handleConfirmed={confirmBulkUpdate}
        filteredPlugins={filteredPlugins}
        otherPlugins={otherPlugins}
        enabledPluginsMap={enabledPluginsMap}
        getMCPConnectionByPluginID={getMCPConnectionByPluginID}
        userPluginSettings={userPluginSettings}
        handleToggleSelection={handleToggleSelection}
        mcpPlugins={mcpPlugins}
        skillPlugins={skillPlugins}
        providerPlugins={providerPlugins}
      />
      <InstalledPluginPanel
        selectedUUID={selectedUUID}
        isEditMode={isEditMode}
        preSelectedPlugin={preSelectedPlugin}
        returnToStore={returnToStore}
        showPluginsStore={showPluginsStore}
        installOrOpenPlugin={installOrOpenPlugin}
        allPlugins={allPlugins}
        setSelectedUUID={setSelectedUUID}
        onCreatePlugin={onCreatePlugin}
        onImportPlugin={onImportPlugin}
        setIsOpen={setIsSkillArchiveUploaderOpen}
        onLoginCloudSync={onLoginCloudSync}
        setUserMcpConnections={setUserMcpConnections}
        plugin={matchingPlugin}
        setInstalledPlugins={setInstalledPlugins}
        setIsEditMode={setIsEditMode}
        scheduleSync={scheduleSync}
        enabledPluginsMap={enabledPluginsMap}
        chatRuntimeContext={chatRuntimeContext}
        setShowUpgradeNotice={setShowUpgradeNotice}
        setEnabledPluginsMap={setEnabledPluginsMap}
        chatFeatures={chatFeatures}
        onShare={onShare}
        isBulkUpdating={isBulkUpdating}
        handleConfirmed={handleConfirmed}
        showUpgradeNotice={showUpgradeNotice}
      />
      <SkillArchiveUploader
        open={isSkillArchiveUploaderOpen}
        setOpen={setIsSkillArchiveUploaderOpen}
        onInstalled={(event) => setSelectedUUID(event.uuid)}
      />
    </PluginManagerColumns>
  );
}
