import type { ChatRuntime } from "../chat/ChatRuntimeContext.tsx";
import { InstalledPluginHeader } from "./InstalledPluginHeader.tsx";

import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.tsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.tsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.tsx";

import { isSkillPlugin } from "../agents/skills.ts";
import { cloneValue } from "../../shared/utils/data.ts";

import { getOAuthClientMetadata } from "./pluginConnections.ts";

import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";

import { PluginCatalog } from "./PluginCatalog.tsx";
import { SkillStore } from "./SkillStore.tsx";
import { McpStore } from "./McpStore.tsx";
import { PluginEditor } from "./PluginEditor.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";

import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.tsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.tsx";
import { BackBox } from "./BackBox.tsx";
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
    <BackBox>
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <Box mb="2" from="onlyPhone">
          <ThemedButton
            icon={<ArrowRightIcon size="4" turn="180" />}
            data-element-id="plugins-manager-back-button"
            onClick={returnToStore}
            theme="transparent"
          >
            <Trans id="iH8pgl" /* Back */ />
          </ThemedButton>
        </Box>
      )}
      {selectedUUID || showPluginsStore ? null : (
        <WideScreenPlaceholder mt="20" column displaySm="flex">
          <Box squareAspect w="20" opacity="dark 80">
            <img src="/assets/modellist-icon.webp" />
          </Box>
          <Paragraph tone="soft" scale="xs" antialiased>
            <Trans id="DDexfM" /* Select a plugin to view its settings */ />
          </Paragraph>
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
        <Column fullHeight minHeightZero>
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
                      ...cloneValue(plugin),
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
                <Stack my="4" noShrink>
                  <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
                </Stack>
              ) : null}
              <Stack grow minHeightZero>
                {isSkillPlugin(plugin) ? (
                  <SkillResourcesTree openedSkill={plugin} key={selectedUUID} />
                ) : (
                  <PluginDetailsAndSettings plugin={plugin} key={selectedUUID} />
                )}
              </Stack>
            </>
          )}
        </Column>
      ) : null}
    </BackBox>
  );
}
