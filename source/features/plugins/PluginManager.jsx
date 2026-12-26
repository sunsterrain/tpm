import { usePluginGroups } from "./usePluginGroups.js";
import { usePluginInstaller } from "./usePluginInstaller.jsx";
import { usePluginRemoval } from "./usePluginRemoval.js";
import { getPluginStoreTabs } from "./pluginStoreTabs.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { PluginsManagerStoreTab } from "./PluginsManagerStoreTab.jsx";
import { InstalledPluginPanel } from "./InstalledPluginPanel.jsx";
import { useEnabledPluginsMap, useUserPluginSettings } from "./pluginPreferences.js";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.js";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useSession } from "../../services/sync/Session.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useInstalledPlugins } from "./useInstalledPlugins.js";
import { useUserMcpConnections } from "./useUserMcpConnections.js";
import { useEffect, useState } from "react";
import { PluginManagerColumns } from "./PluginManagerElements.jsx";

export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync,
}) {
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [, setInstalledPlugins] = useInstalledPlugins(null);
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [selectedUUID, setSelectedUUID] = useState(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [userPluginSettings] = useUserPluginSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const { scheduleSync } = useSession();
  const { allPlugins } = useAvailablePlugins();
  const installPlugins = usePluginInstaller();
  const removePlugins = usePluginRemoval();
  const managed =
    chatRuntimeContext?.serverHostConfig?.managed &&
    !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey;
  const [searchText, setSearchText] = useState("");
  const [isBulkActionMode, setIsBulkActionMode] = useState(false);
  const [selectedPluginIDs, setSelectedPluginIDs] = useState(new Set());
  const [showUpgradeNotice, setShowUpgradeNotice] = useState(false);
  const [isSkillArchiveUploaderOpen, setIsSkillArchiveUploaderOpen] = useState(false);
  const [isBulkUpdating, setIsBulkUpdating] = useState(false);
  const { filteredPlugins, providerPlugins, mcpPlugins, skillPlugins, otherPlugins } =
    usePluginGroups(allPlugins, searchText);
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
  const deletePlugin = async () => {
    setIsBulkUpdating(true);
    try {
      await removePlugins({
        pluginUUIDs: [selectedUUID],
        plugins: selectedPlugin ? [selectedPlugin] : [],
      });
      returnToStore();
      setIsEditMode(false);
      scheduleSync();
    } finally {
      setIsBulkUpdating(false);
    }
  };
  const selectedPlugin = allPlugins.find((plugin) => plugin.uuid === selectedUUID);
  const installOrOpenPlugin = async (
    pluginUUIDs,
    { openSettings = false, ...installOptions } = {},
  ) => {
    const newPlugins = await installPlugins(pluginUUIDs, installOptions);
    if (!newPlugins) return;
    if (openSettings && newPlugins.length === 1) {
      setSelectedUUID(newPlugins[0].uuid);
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
  const selectablePlugins = filteredPlugins.filter(
    (plugin) => plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
  );
  const deleteSelectedPlugins = async () => {
    setIsBulkUpdating(true);
    try {
      const plugins = allPlugins.filter(
        (plugin) =>
          selectedPluginIDs.has(plugin.uuid) &&
          !plugin.internalPlugin &&
          plugin.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL",
      );
      await removePlugins({ pluginUUIDs: plugins.map((plugin) => plugin.uuid), plugins });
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
  return (
    <PluginManagerColumns>
      <PluginsManagerStoreTab
        selectedUUID={selectedUUID}
        preSelectedPlugin={preSelectedPlugin}
        isEditMode={isEditMode}
        showPluginsStore={showPluginsStore}
        tabs={getPluginStoreTabs()}
        setSelectedUUID={setSelectedUUID}
        searchText={searchText}
        setSearchText={setSearchText}
        setIsBulkActionMode={setIsBulkActionMode}
        isBulkActionMode={isBulkActionMode}
        selectablePlugins={selectablePlugins}
        selectedPluginIDs={selectedPluginIDs}
        setSelectedPluginIDs={setSelectedPluginIDs}
        allPlugins={allPlugins}
        setEnabledPluginsMap={setEnabledPluginsMap}
        stopBulkAction={stopBulkAction}
        scheduleSync={scheduleSync}
        managed={managed}
        isBulkUpdating={isBulkUpdating}
        deleteSelectedPlugins={deleteSelectedPlugins}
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
        setIsSkillArchiveUploaderOpen={setIsSkillArchiveUploaderOpen}
        onLoginCloudSync={onLoginCloudSync}
        setUserMcpConnections={setUserMcpConnections}
        plugin={selectedPlugin}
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
        deletePlugin={deletePlugin}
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
