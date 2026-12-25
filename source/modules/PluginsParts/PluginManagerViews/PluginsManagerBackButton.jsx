import { TrashIcon } from "../../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../ui/ConfirmationButton.jsx";
import { EditPencilIcon } from "../../icons/EditPencilIcon.jsx";
import { ConfigurableToggleSwitch } from "../../ui/ConfigurableToggleSwitch.jsx";
import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import "../../Plugins.jsx";
import { PluginDetailsAndSettings } from "../../plugins/PluginDetailsAndSettings.jsx";
import { SkillResourcesTree } from "../../agents/SkillResourcesTree.jsx";
import { FeatureUpgradeNotice } from "../../account/FeatureUpgradeNotice.jsx";
import { ShareIcon } from "../../icons/ClockSearchAndUtilityIcons.jsx";
import { isSkillPlugin } from "../../ChatUtilities.jsx";
import { getPluginFunctions } from "../../ChatStorage.jsx";
import { PluginIcon } from "../../plugins/PluginIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import {
  getOAuthClientMetadata,
  cloneValue,
  isPluginAllowed,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PluginsStoreSelectMultipleButton } from "../PluginsStoreSelectMultipleButton.jsx";
import { SkillsStoreSelectMultipleButton } from "../SkillsStoreSelectMultipleButton.jsx";
import { McpStore } from "../McpStore.jsx";
import { PluginEditor } from "../PluginEditor.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
import { SplitRow } from "../../components/ui/SplitRow.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Box } from "../../components/ui/Box.jsx";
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
  setFlag,
  setEnabledPluginsMap,
  chatFeatures,
  onShare,
  isBulkUpdating,
  handleConfirmed,
  value: showUpgradeNotice,
}) {
  return (
    <div className="w-full sm:h-full sm:flex sm:flex-col sm:min-h-0">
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
        <Stack
          mt="20"
          hidden
          className="sm:flex flex-col"
          align="center"
          justify="center"
          gap="2"
          fullWidth
          mx="auto"
        >
          <Box squareAspect w="20" className="dark:opacity-80">
            <img src="/assets/modellist-icon.webp" />
          </Box>
          <Paragraph tone="soft" scale="xs" antialiased>
            <Trans id="DDexfM" /* Select a plugin to view its settings */ />
          </Paragraph>
        </Stack>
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
            setUserMcpConnections((items) => [...mapped, ...items]);
            if (openSettings && mapped.length === 1) {
              setSelectedUUID(mapped[0].id);
            }
          }}
        />
      ) : null}
      {plugin ? (
        <Column fullHeight minHeightZero>
          {isEditMode ? (
            <Stack grow minHeightZero overflow="yAuto" scrollbar>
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
            </Stack>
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
                      setFlag(true);
                    else {
                      setFlag(false);
                      setEnabledPluginsMap((previousEnabledPluginsMap) => ({
                        ...previousEnabledPluginsMap,
                        [plugin.id]: {
                          enabled,
                        },
                      }));
                    }
                  }}
                  label={
                    <Heading
                      scale="xl2"
                      weight="semibold"
                      layout="rowStart"
                      gap="2"
                      minZero
                    >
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
                        <Text
                          noShrink
                          tone="grayInk"
                          fill="gray"
                          scale="xs"
                          weight="medium"
                          px="1.5"
                          py="0.5"
                          rounded="full"
                        >
                          MCP
                        </Text>
                      ) : null}
                    </Heading>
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
                      <Button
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
                        rounded="xl"
                        layout="rowCenter"
                        gap="2"
                        transition="colors"
                        box="square"
                        disabledCursor
                        tone="strong"
                        mutedText="light"
                        h="10"
                        outlineColor="slate"
                        disabledFill="clear"
                        className="hover:bg-slate-900/20 active:bg-slate-900/25"
                      >
                        <ShareIcon className="w-5 h-5" />
                      </Button>
                    )}
                    {plugin.mcpHttpPlugin || isSkillPlugin(plugin) ? null : (
                      <Button
                        data-element-id="plugins-manager-edit-button"
                        onClick={() => setIsEditMode(true)}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CL5Gfb" /* Edit plugin */,
                        })}
                        rounded="xl"
                        layout="rowCenter"
                        gap="2"
                        transition="colors"
                        box="square"
                        disabledCursor
                        tone="strong"
                        mutedText="light"
                        h="10"
                        outlineColor="slate"
                        disabledFill="clear"
                        className="hover:bg-slate-900/20 active:bg-slate-900/25"
                      >
                        <EditPencilIcon className="w-5 h-5" />
                      </Button>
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
    </div>
  );
}
