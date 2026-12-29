import type { Plugin } from "../../shared/types";
import { usePluginGroups } from "./usePluginGroups.ts";
import { usePluginInstaller } from "./usePluginInstaller.tsx";
import { usePluginRemoval } from "./usePluginRemoval.ts";
import { getPluginStoreTabs } from "./pluginStoreTabs.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { PluginsManagerStoreTab } from "./PluginsManagerStoreTab.tsx";
import { InstalledPluginPanel } from "./InstalledPluginPanel.tsx";
import { useEnabledPluginsMap, useUserPluginSettings } from "./pluginPreferences.ts";
import { SkillArchiveUploader } from "../agents/SkillArchiveUploader.tsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { useSession } from "../../services/sync/Session.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useInstalledPlugins } from "./useInstalledPlugins.ts";
import { useUserMcpConnections } from "./useUserMcpConnections.ts";
import { useEffect, useState } from "react";
import { PluginManagerColumns } from "./PluginManagerElements.tsx";

interface PluginManagerProps {
  onShare: (event: any) => void;
  preSelectedPlugin?: any;
  showPluginsStore: boolean | undefined;
  onCreatePlugin: () => void;
  onImportPlugin: () => void;
  onLoginCloudSync: any;
  chatPlugins?: Plugin[];
}

export function PluginManager({
  onShare,
  preSelectedPlugin,
  showPluginsStore,
  onCreatePlugin,
  onImportPlugin,
  onLoginCloudSync,
}: PluginManagerProps) {
  const [userMcpConnections, setUserMcpConnections] = useUserMcpConnections();
  const [, setInstalledPlugins] = useInstalledPlugins(null);
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const [selectedUUID, setSelectedUUID] = useState<string | null>(null);
  const [isEditMode, setIsEditMode] = useState(false);
  const [userPluginSettings] = useUserPluginSettings({});
  const chatRuntimeContext = useChatRuntimeContext();
  const { chatFeatures } = chatRuntimeContext.serverHostConfig || {};
  const { scheduleSync } = useSession();
  const { allPlugins } = useAvailablePlugins();
  const installPlugins = usePluginInstaller();
  const removePlugins: any = usePluginRemoval();
  const managed =
    chatRuntimeContext?.serverHostConfig?.managed &&
    !chatRuntimeContext?.serverHostConfig?.allowUserAPIKey;
  const [searchText, setSearchText] = useState("");
  const [isBulkActionMode, setIsBulkActionMode] = useState(false);
  const [selectedPluginIDs, setSelectedPluginIDs] = useState<Set<string>>(new Set());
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
    pluginUUIDs: string[],
    { openSettings = false, ...installOptions }: { openSettings?: boolean } = {},
  ) => {
    const newPlugins = await installPlugins(pluginUUIDs, installOptions);
    if (!newPlugins) return;
    if (openSettings && newPlugins.length === 1) {
      setSelectedUUID(newPlugins[0]!.uuid);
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
  const getMCPConnectionByPluginID = (id: string) =>
    userMcpConnections.find((userMcpConnection) => userMcpConnection.id === id);
  const handleToggleSelection = (pluginUUID: string) => {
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
