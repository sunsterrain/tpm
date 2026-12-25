import { TrashIcon } from "../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../shared/icons/EditPencilIcon.jsx";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PluginDetailsAndSettings } from "./PluginDetailsAndSettings.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { FeatureUpgradeNotice } from "../account/FeatureUpgradeNotice.jsx";
import { ShareIcon } from "../../shared/icons/ClockSearchAndUtilityIcons.jsx";
import { isSkillPlugin } from "../agents/skills.js";
import { cloneValue } from "../../shared/utils/data.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { isPluginAllowed } from "./pluginDefinitions.js";
import { getOAuthClientMetadata } from "./pluginConnections.js";
import { getPluginFunctions } from "../../services/storage/ChatStorage.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PluginsStoreSelectMultipleButton } from "./PluginsStoreSelectMultipleButton.jsx";
import { SkillsStoreSelectMultipleButton } from "./SkillsStoreSelectMultipleButton.jsx";
import { McpStore } from "./McpStore.jsx";
import { PluginEditor } from "./PluginEditor.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { GrayCountBadge } from "../../shared/ui/text/GrayCountBadge.jsx";
import { PluginTitleHeading } from "../../shared/ui/text/PluginTitleHeading.jsx";
import { PluginToolbarButton } from "../../shared/ui/buttons/PluginToolbarButton.jsx";
import { ScrollingPane } from "../../shared/ui/layout/ScrollingPane.jsx";
import { WideScreenPlaceholder } from "../../shared/ui/layout/WideScreenPlaceholder.jsx";
import { BackBox } from "./BackBox.jsx";

export function PluginsManagerBackButton({
  selectedUUID,
  isEditMode,
  preSelectedPlugin,
  handleThemedButtonClick,
  showPluginsStore,
  handleSelected,
  allPlugins,
  setSelectedUUID,
  onCreatePlugin,
  onImportPlugin,
  setIsOpen,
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
  handleConfirmed,
  value: showUpgradeNotice,
}) {
  return (
    <BackBox>
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <Box mb="2" from="onlyPhone">
          <ThemedButton
            data-element-id="plugins-manager-back-button"
            onClick={handleThemedButtonClick}
            theme="transparent"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            <span>
              <Trans id="iH8pgl" /* Back */ />
            </span>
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
        <PluginsStoreSelectMultipleButton
          onSelected={handleSelected}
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
        <SkillsStoreSelectMultipleButton
          onSelected={handleSelected}
          installedUUIDs={allPlugins.flatMap((allPlugin) =>
            [allPlugin.uuid, allPlugin.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onAddSkill={() => setIsOpen(true)}
          onLoginCloudSync={onLoginCloudSync}
        />
      ) : null}
      {selectedUUID === "MCP_STORE" && showPluginsStore ? (
        <McpStore
          oauthCallbackURL={getOAuthClientMetadata().redirectURI}
          onAddConnections={(event, { openSettings } = {}) => {
            const mapped = event.map((item) => ({
              id: uuidv4(),
              createdAt: new Date(),
              ...item,
            }));
            setUserMcpConnections((previousUserMcpConnections) => [
              ...mapped,
              ...previousUserMcpConnections,
            ]);
            if (openSettings && mapped.length === 1) {
              setSelectedUUID(mapped[0].id);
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
              <SplitRow gap="4" wrapItems noShrink>
                <ConfigurableToggleSwitch
                  data-element-id="plugins-manager-enable-toggle"
                  allowShrink={true}
                  enabled={!!enabledPluginsMap[plugin.id]?.enabled}
                  setEnabled={(enabled) => {
                    if (
                      !isPluginAllowed(
                        plugin,
                        chatRuntimeContext.userCanUse("unlimitedPlugins"),
                      ) &&
                      enabled
                    )
                      setShowUpgradeNotice(true);
                    else {
                      setShowUpgradeNotice(false);
                      setEnabledPluginsMap((previousEnabledPluginsMap) => ({
                        ...previousEnabledPluginsMap,
                        [plugin.id]: {
                          enabled,
                        },
                      }));
                    }
                  }}
                  label={
                    <PluginTitleHeading>
                      <InlineRow
                        box="8"
                        extraClassName="justify-center"
                        noShrink
                      >
                        <PluginIcon size="medium" plugin={plugin} />
                      </InlineRow>
                      <Text truncate>{plugin.title}</Text>
                      {getPluginFunctions(plugin).find(
                        (pluginFunction) =>
                          pluginFunction.implementationType === "mcp",
                      ) ? (
                        <GrayCountBadge noShrink>MCP</GrayCountBadge>
                      ) : null}
                    </PluginTitleHeading>
                  }
                  labelOrder="last"
                  key={plugin.id}
                />
                {plugin.mcpDetails?.generated ||
                plugin.internalPlugin ||
                plugin.isOrgPlugin ||
                !isChatFeatureEnabled("addNewPlugins", chatFeatures) ? null : (
                  <Row ms="auto" justify="end" gap="2">
                    {plugin.system ||
                    plugin.mcpHttpPlugin ||
                    isSkillPlugin(plugin) ? null : (
                      <PluginToolbarButton
                        data-element-id="plugins-manager-share-button"
                        aria-label={i18n._({
                          id: "xy569a" /* Share {0} */,
                          values: {
                            0: plugin.title,
                          },
                        })}
                        onClick={() => {
                          onShare(plugin);
                        }}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CB-kHM" /* Share plugin */,
                        })}
                      >
                        <ShareIcon className="w-5 h-5" />
                      </PluginToolbarButton>
                    )}
                    {plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
                      <PluginToolbarButton
                        data-element-id="plugins-manager-edit-button"
                        onClick={() => setIsEditMode(true)}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CL5Gfb" /* Edit plugin */,
                        })}
                      >
                        <EditPencilIcon className="w-5 h-5" />
                      </PluginToolbarButton>
                    )}
                    {plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ||
                    isBulkUpdating ? null : (
                      <ConfirmationButton
                        data-element-id="plugins-manager-uninstall-button"
                        as="div"
                        onConfirmed={handleConfirmed}
                        confirmText={() => (
                          <ThemedButton
                            data-element-id="plugins-manager-uninstall-confirm-button"
                            as="span"
                            size="size10"
                            theme="red"
                          >
                            <TrashIcon className="w-5 h-5" />
                            <span className="hover:underline">
                              <Trans id="Aqw8Kb" /* Sure? */ />
                            </span>
                          </ThemedButton>
                        )}
                      >
                        <ThemedButton
                          data-element-id="plugins-manager-uninstall-initial-button"
                          as="span"
                          size="size10"
                          theme="red"
                        >
                          <TrashIcon className="w-5 h-5" />
                          <span>
                            <Trans id="fo0VXg" /* Uninstall */ />
                          </span>
                        </ThemedButton>
                      </ConfirmationButton>
                    )}
                  </Row>
                )}
              </SplitRow>
              {showUpgradeNotice ? (
                <Stack my="4" noShrink>
                  <FeatureUpgradeNotice name={`"${plugin.title}" plugin`} />
                </Stack>
              ) : null}
              <Stack grow minHeightZero>
                {isSkillPlugin(plugin) ? (
                  <SkillResourcesTree plugin={plugin} key={selectedUUID} />
                ) : (
                  <PluginDetailsAndSettings
                    plugin={plugin}
                    key={selectedUUID}
                  />
                )}
              </Stack>
            </>
          )}
        </Column>
      ) : null}
    </BackBox>
  );
}
