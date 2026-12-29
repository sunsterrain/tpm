import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { InstalledPluginHeader } from "./InstalledPluginHeader.tsx";

import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.tsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.tsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";

import { isSkillPlugin } from "../agents/skills.ts";

import { getOAuthClientMetadata } from "./pluginConnections.ts";

import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";

import { PluginCatalog } from "./PluginCatalog.tsx";
import { SkillStore } from "./SkillStore.tsx";
import { McpStore } from "./McpStore.tsx";
import { PluginEditor } from "./PluginEditor.tsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.tsx";

import type { Plugin } from "../../shared/types";
import type { Dispatch, MouseEvent, SetStateAction } from "react";

interface InstalledPluginPanelProps {
  selectedUUID: string | null;
  isEditMode: boolean;
  preSelectedPlugin: boolean | undefined;
  returnToStore: (event: MouseEvent<any>) => void;
  showPluginsStore?: boolean;
  installOrOpenPlugin: (pluginUUIDs: string[], value: any) => void;
  allPlugins: any[];
  setSelectedUUID: Dispatch<SetStateAction<string | null>>;
  onCreatePlugin: () => void;
  onImportPlugin: () => void;
  setIsSkillArchiveUploaderOpen: Dispatch<SetStateAction<boolean>>;
  onLoginCloudSync: () => void;
  setUserMcpConnections: (connectionsOrUpdater: (previousUserMcpConnections: any) => any[]) => void;
  plugin: Plugin;
  setInstalledPlugins: (
    pluginsOrUpdater:
      | ((previousInstalledPlugins: Plugin[]) => any[])
      | ((previousInstalledPlugins: Plugin[]) => any[]),
  ) => void;
  setIsEditMode: Dispatch<SetStateAction<boolean>>;
  scheduleSync: () => void;
  enabledPluginsMap: Record<string, { enabled: boolean }>;
  chatRuntimeContext: ChatRuntime;
  setShowUpgradeNotice: Dispatch<SetStateAction<boolean>>;
  setEnabledPluginsMap: (nextStateOrUpdater: (previousEnabledPluginsMap: any) => any) => void;
  chatFeatures: Record<string, any> | null | undefined;
  onShare: (event: Plugin) => void;
  isBulkUpdating: boolean;
  deletePlugin: () => Promise<void>;
  showUpgradeNotice: boolean;
}

export function InstalledPluginPanel({
  selectedUUID,
  isEditMode,
  preSelectedPlugin,
  returnToStore,
  showPluginsStore,
  installOrOpenPlugin,
  allPlugins,
  setSelectedUUID,
  onCreatePlugin,
  onImportPlugin,
  setIsSkillArchiveUploaderOpen,
  onLoginCloudSync,
  setUserMcpConnections,
  plugin,
  setInstalledPlugins,
  setIsEditMode,
  scheduleSync,
  enabledPluginsMap,
  chatRuntimeContext,
  setShowUpgradeNotice,
  setEnabledPluginsMap,
  chatFeatures,
  onShare,
  isBulkUpdating,
  deletePlugin,
  showUpgradeNotice,
}: InstalledPluginPanelProps) {
  return (
    <div className="w-full sm:h-full sm:flex sm:flex-col sm:min-h-0">
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <div className="mb-2 sm:hidden">
          <ThemedButton
            icon={<ArrowRightIcon className="w-4 h-4 rotate-180" />}
            data-element-id="plugins-manager-back-button"
            onClick={returnToStore}
            theme="transparent"
          >
            <Trans id="Back" />
          </ThemedButton>
        </div>
      )}
      {selectedUUID || showPluginsStore ? null : (
        <WideScreenPlaceholder className="mt-20 flex-col sm:flex">
          <div className="aspect-square w-20 dark:opacity-80">
            <img src="/assets/modellist-icon.webp" />
          </div>
          <p className="text-slate-500 dark:text-slate-400 text-xs antialiased">
            <Trans id="Select a plugin to view its settings" />
          </p>
        </WideScreenPlaceholder>
      )}
      {selectedUUID === "STORE" && showPluginsStore ? (
        <PluginCatalog
          onSelected={installOrOpenPlugin}
          installedUUIDs={allPlugins.flatMap((allPlugin) =>
            [allPlugin.uuid, allPlugin.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onCreatePlugin={onCreatePlugin}
          onImportPlugin={onImportPlugin}
        />
      ) : null}
      {selectedUUID === "SKILL_STORE" && showPluginsStore ? (
        <SkillStore
          onSelected={installOrOpenPlugin}
          installedUUIDs={allPlugins.flatMap((allPlugin) =>
            [allPlugin.uuid, allPlugin.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onAddSkill={() => setIsSkillArchiveUploaderOpen(true)}
          onLoginCloudSync={onLoginCloudSync}
        />
      ) : null}
      {selectedUUID === "MCP_STORE" && showPluginsStore ? (
        <McpStore
          oauthCallbackURL={getOAuthClientMetadata().redirectURI}
          onAddConnections={(event, { openSettings }: any = {}) => {
            const importedPlugins = event.map((item) => ({
              id: uuidv4(),
              createdAt: new Date(),
              ...item,
            }));
            setUserMcpConnections((previousUserMcpConnections) => [
              ...importedPlugins,
              ...previousUserMcpConnections,
            ]);
            if (openSettings && importedPlugins.length === 1) {
              setSelectedUUID(importedPlugins[0].id);
            }
          }}
        />
      ) : null}
      {plugin ? (
        <div className="flex flex-col h-full min-h-0">
          {isEditMode ? (
            <ScrollingPane>
              <PluginEditor
                plugin={plugin}
                readOnly={plugin.system}
                isSystemPlugin={plugin.system}
                onDuplicated={() => {
                  const selectedUUID = uuidv4();
                  setInstalledPlugins((previousInstalledPlugins: Plugin[]) => [
                    ...previousInstalledPlugins,
                    {
                      ...structuredClone(plugin),
                      system: false,
                      title: `${plugin.title} (Copy)`,
                      sourceUUID: null,
                      uuid: selectedUUID,
                      syncedAt: null,
                      createdAt: new Date(),
                      id: selectedUUID,
                    },
                  ]);
                  setSelectedUUID(selectedUUID);
                  setIsEditMode(false);
                  scheduleSync();
                }}
                onCanceled={() => setIsEditMode(false)}
                onSaved={(event: any) => {
                  setInstalledPlugins((previousInstalledPlugins: Plugin[]) =>
                    previousInstalledPlugins.map((previousInstalledPlugin) =>
                      previousInstalledPlugin.uuid === event.uuid
                        ? {
                            ...previousInstalledPlugin,
                            ...event,
                          }
                        : previousInstalledPlugin,
                    ),
                  );
                  setIsEditMode(false);
                  scheduleSync();
                }}
                showTypingMindCustomAds={true}
                key={selectedUUID}
              />
            </ScrollingPane>
          ) : (
            <>
              <InstalledPluginHeader
                enabledPluginsMap={enabledPluginsMap}
                plugin={plugin}
                chatRuntimeContext={chatRuntimeContext}
                setShowUpgradeNotice={setShowUpgradeNotice}
                setEnabledPluginsMap={setEnabledPluginsMap}
                chatFeatures={chatFeatures}
                onShare={onShare}
                setIsEditMode={setIsEditMode}
                isBulkUpdating={isBulkUpdating}
                handleConfirmed={deletePlugin}
              />
              {showUpgradeNotice ? (
                <div className="my-4 shrink-0">
                  <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
                </div>
              ) : null}
              <div className="flex-1 min-h-0">
                {isSkillPlugin(plugin) ? (
                  <SkillResourcesTree openedSkill={plugin} key={selectedUUID} />
                ) : (
                  <PluginDetailsAndSettings plugin={plugin} key={selectedUUID} />
                )}
              </div>
            </>
          )}
        </div>
      ) : null}
    </div>
  );
}
