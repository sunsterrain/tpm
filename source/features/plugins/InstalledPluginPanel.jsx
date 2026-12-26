import { InstalledPluginHeader } from "./InstalledPluginHeader.jsx";

import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";

import { isSkillPlugin } from "../agents/skills.ts";
import { cloneValue } from "../../shared/utils/data.ts";

import { getOAuthClientMetadata } from "./pluginConnections.ts";

import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";

import { PluginCatalog } from "./PluginCatalog.jsx";
import { SkillStore } from "./SkillStore.jsx";
import { McpStore } from "./McpStore.jsx";
import { PluginEditor } from "./PluginEditor.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";

import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";

import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.jsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.jsx";
import { BackBox } from "./BackBox.jsx";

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
}) {
  return (
    <BackBox>
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <Box mb="2" from="onlyPhone">
          <ThemedButton
            icon={<ArrowRightIcon className="w-4 h-4 rotate-180" />}
            data-element-id="plugins-manager-back-button"
            onClick={returnToStore}
            theme="transparent"
          >
            <Trans id="iH8pgl" /* Back */ />
          </ThemedButton>
        </Box>
      )}
      {selectedUUID || showPluginsStore ? null : (
        <WideScreenPlaceholder mt="20" className="sm:flex flex-col">
          <Box squareAspect w="20" className="dark:opacity-80">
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
          onAddConnections={(event, { openSettings } = {}) => {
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
                  setInstalledPlugins((previousInstalledPlugins) => [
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
                onSaved={(event) => {
                  setInstalledPlugins((previousInstalledPlugins) =>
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
