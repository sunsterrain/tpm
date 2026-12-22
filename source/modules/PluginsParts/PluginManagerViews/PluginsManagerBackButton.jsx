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
import { uuidv4 } from "../../state/UuidUtilities.jsx";
import {
  getOAuthClientMetadata,
  cloneValue,
  isPluginAllowed,
  isChatFeatureEnabled,
} from "../../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { PluginsStoreSelectMultipleButtonView } from "../PluginsStoreSelectMultipleButtonView.jsx";
import { SkillsStoreSelectMultipleButtonView } from "../SkillsStoreSelectMultipleButtonView.jsx";
import { McpStore } from "../McpStore.jsx";
import { PluginEditor } from "../PluginEditor.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
export function PluginsManagerBackButton({
  selectedUUID,
  isEditMode,
  preSelectedPlugin,
  ed: ed2,
  showPluginsStore,
  er: er2,
  allPlugins,
  setSelectedUUID,
  onCreatePlugin,
  onImportPlugin,
  X: X10,
  onLoginCloudSync,
  h: callback,
  en: en2,
  f: callback2,
  setIsEditMode,
  scheduleSync,
  enabledPluginsMap,
  E: E10,
  V: V10,
  setEnabledPluginsMap,
  chatFeatures,
  onShare,
  W: W10,
  ei: ei2,
  q: value,
}) {
  return (
    <div className="w-full sm:h-full sm:flex sm:flex-col sm:min-h-0">
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <div className="sm:hidden mb-2">
          <ThemedButton
            data-element-id="plugins-manager-back-button"
            onClick={ed2}
            theme="transparent"
          >
            <ArrowRightIcon className="w-4 h-4 rotate-180" />
            <span>
              <Trans id="iH8pgl" />
            </span>
          </ThemedButton>
        </div>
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
          <div className="w-20 aspect-square dark:opacity-80">
            <img src="/assets/modellist-icon.webp" />
          </div>
          <Text as="p" tone="soft" scale="xs" antialiased>
            <Trans id="DDexfM" />
          </Text>
        </Stack>
      )}
      {selectedUUID === "STORE" && showPluginsStore ? (
        <PluginsStoreSelectMultipleButtonView
          onSelected={er2}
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
        <SkillsStoreSelectMultipleButtonView
          onSelected={er2}
          installedUUIDs={allPlugins.flatMap((allPlugin) =>
            [allPlugin.uuid, allPlugin.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onAddSkill={() => X10(true)}
          onLoginCloudSync={onLoginCloudSync}
        />
      ) : null}
      {selectedUUID === "MCP_STORE" && showPluginsStore ? (
        <McpStore
          oauthCallbackURL={getOAuthClientMetadata().redirectURI}
          onAddConnections={(event, { openSettings } = {}) => {
            let mapped = event.map((item) => ({
              id: uuidv4(),
              createdAt: new Date(),
              ...item,
            }));
            callback((items) => [...mapped, ...items]);
            openSettings &&
              mapped.length === 1 &&
              setSelectedUUID(mapped[0].id);
          }}
        />
      ) : null}
      {en2 ? (
        <Stack layout="column" fullHeight minHeightZero>
          {isEditMode ? (
            <Stack grow minHeightZero overflow="yAuto" scrollbar>
              <PluginEditor
                plugin={en2}
                readOnly={en2.system}
                isSystemPlugin={en2.system}
                onDuplicated={() => {
                  let selectedUUID2 = uuidv4();
                  callback2((items) => [
                    ...items,
                    {
                      ...cloneValue(en2),
                      system: false,
                      title: `${en2.title} (Copy)`,
                      sourceUUID: null,
                      uuid: selectedUUID2,
                      syncedAt: null,
                      createdAt: new Date(),
                      id: selectedUUID2,
                    },
                  ]);
                  setSelectedUUID(selectedUUID2);
                  setIsEditMode(false);
                  scheduleSync();
                }}
                onCanceled={() => setIsEditMode(false)}
                onSaved={(event) => {
                  callback2((items) =>
                    items.map((item) =>
                      item.uuid === event.uuid
                        ? {
                            ...item,
                            ...event,
                          }
                        : item,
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
            <ReactJsxRuntime.Fragment>
              <Stack
                layout="row"
                align="center"
                justify="between"
                gap="4"
                wrapItems
                noShrink
              >
                <ConfigurableToggleSwitch
                  data-element-id="plugins-manager-enable-toggle"
                  allowShrink={true}
                  enabled={!!enabledPluginsMap[en2.id]?.enabled}
                  setEnabled={(value2) => {
                    if (
                      !isPluginAllowed(
                        en2,
                        E10.userCanUse("unlimitedPlugins"),
                      ) &&
                      value2
                    )
                      V10(true);
                    else {
                      V10(false);
                      setEnabledPluginsMap((previousEnabledPluginsMap) => ({
                        ...previousEnabledPluginsMap,
                        [en2.id]: {
                          enabled: value2,
                        },
                      }));
                    }
                  }}
                  label={
                    <Text
                      as="h2"
                      scale="xl2"
                      weight="semibold"
                      layout="rowStart"
                      gap="2"
                      minZero
                    >
                      <Text
                        className="w-8 h-8"
                        layout="row"
                        extraClassName="justify-center"
                        noShrink
                      >
                        <PluginIcon size="medium" plugin={en2} />
                      </Text>
                      <Text truncate>{en2.title}</Text>
                      {getPluginFunctions(en2).find(
                        (item) => item.implementationType === "mcp",
                      ) ? (
                        <Text
                          noShrink
                          className="bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200"
                          scale="xs"
                          weight="medium"
                          px="1.5"
                          py="0.5"
                          rounded="full"
                        >
                          MCP
                        </Text>
                      ) : null}
                    </Text>
                  }
                  labelOrder="last"
                  key={en2.id}
                />
                {en2.mcpDetails?.generated ||
                en2.internalPlugin ||
                en2.isOrgPlugin ||
                !isChatFeatureEnabled("addNewPlugins", chatFeatures) ? null : (
                  <Stack
                    className="ms-auto"
                    layout="row"
                    align="center"
                    justify="end"
                    gap="2"
                  >
                    {en2.system ||
                    en2.mcpHttpPlugin ||
                    isSkillPlugin(en2) ? null : (
                      <Button
                        data-element-id="plugins-manager-share-button"
                        aria-label={i18n._({
                          id: "xy569a",
                          values: {
                            0: en2.title,
                          },
                        })}
                        onClick={() => {
                          onShare(en2);
                        }}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CB-kHM",
                        })}
                        rounded="xl"
                        layout="rowCenter"
                        gap="2"
                        transition="colors"
                        box="square"
                        disabledCursor
                        className="focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:bg-transparent disabled:text-neutral-400 hover:bg-slate-900/20 active:bg-slate-900/25 h-10"
                      >
                        <ShareIcon className="w-5 h-5" />
                      </Button>
                    )}
                    {en2.mcpHttpPlugin || isSkillPlugin(en2) ? null : (
                      <Button
                        data-element-id="plugins-manager-edit-button"
                        onClick={() => setIsEditMode(true)}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CL5Gfb",
                        })}
                        rounded="xl"
                        layout="rowCenter"
                        gap="2"
                        transition="colors"
                        box="square"
                        disabledCursor
                        className="focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:bg-transparent disabled:text-neutral-400 hover:bg-slate-900/20 active:bg-slate-900/25 h-10"
                      >
                        <EditPencilIcon className="w-5 h-5" />
                      </Button>
                    )}
                    {en2.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ||
                    W10 ? null : (
                      <ConfirmationButton
                        data-element-id="plugins-manager-uninstall-button"
                        as="div"
                        onConfirmed={ei2}
                        confirmText={() => (
                          <ThemedButton
                            data-element-id="plugins-manager-uninstall-confirm-button"
                            as="span"
                            size="size10"
                            theme="red"
                          >
                            <TrashIcon className="w-5 h-5" />
                            <span className="hover:underline">
                              <Trans id="Aqw8Kb" />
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
                            <Trans id="fo0VXg" />
                          </span>
                        </ThemedButton>
                      </ConfirmationButton>
                    )}
                  </Stack>
                )}
              </Stack>
              {value ? (
                <Stack my="4" noShrink>
                  <FeatureUpgradeNotice name={`"${en2.title}" plugin`} />
                </Stack>
              ) : null}
              <Stack grow minHeightZero>
                {isSkillPlugin(en2) ? (
                  <SkillResourcesTree plugin={en2} key={selectedUUID} />
                ) : (
                  <PluginDetailsAndSettings plugin={en2} key={selectedUUID} />
                )}
              </Stack>
            </ReactJsxRuntime.Fragment>
          )}
        </Stack>
      ) : null}
    </div>
  );
}
