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
export function renderPluginsManagerBackButton({
  selectedUUID,
  isEditMode,
  preSelectedPlugin,
  ed,
  showPluginsStore,
  er,
  allPlugins,
  setSelectedUUID,
  onCreatePlugin,
  onImportPlugin,
  X,
  onLoginCloudSync,
  h,
  en,
  f,
  setIsEditMode,
  scheduleSync,
  enabledPluginsMap,
  E,
  V,
  setEnabledPluginsMap,
  chatFeatures,
  onShare,
  W,
  ei,
  q,
}) {
  return (
    <div className="w-full sm:h-full sm:flex sm:flex-col sm:min-h-0">
      {!selectedUUID || isEditMode || preSelectedPlugin ? null : (
        <div className="sm:hidden mb-2">
          <ThemedButton
            data-element-id="plugins-manager-back-button"
            onClick={ed}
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
        <div className="mt-20 hidden sm:flex flex-col items-center justify-center gap-2 w-full mx-auto">
          <div className="w-20 aspect-square dark:opacity-80">
            <img src="/assets/modellist-icon.webp" />
          </div>
          <p className="text-slate-500 text-xs antialiased dark:text-slate-400">
            <Trans id="DDexfM" />
          </p>
        </div>
      )}
      {"STORE" === selectedUUID && showPluginsStore ? (
        <PluginsStoreSelectMultipleButtonView
          onSelected={er}
          installedUUIDs={allPlugins.flatMap((e) =>
            [e.uuid, e.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onCreatePlugin={onCreatePlugin}
          onImportPlugin={onImportPlugin}
        />
      ) : null}
      {"SKILL_STORE" === selectedUUID && showPluginsStore ? (
        <SkillsStoreSelectMultipleButtonView
          onSelected={er}
          installedUUIDs={allPlugins.flatMap((e) =>
            [e.uuid, e.sourceUUID].filter(Boolean),
          )}
          onSelectSingleUUID={setSelectedUUID}
          allPlugins={allPlugins}
          onAddSkill={() => X(true)}
          onLoginCloudSync={onLoginCloudSync}
        />
      ) : null}
      {"MCP_STORE" === selectedUUID && showPluginsStore ? (
        <McpStore
          oauthCallbackURL={getOAuthClientMetadata().redirectURI}
          onAddConnections={(e, { openSettings } = {}) => {
            let s = e.map((e) => ({
              id: uuidv4(),
              createdAt: new Date(),
              ...e,
            }));
            h((e) => [...s, ...e]);
            openSettings && 1 === s.length && setSelectedUUID(s[0].id);
          }}
        />
      ) : null}
      {en ? (
        <div className="flex flex-col h-full min-h-0">
          {isEditMode ? (
            <div className="flex-1 min-h-0 overflow-y-auto custom-scrollbar">
              <PluginEditor
                plugin={en}
                readOnly={en.system}
                isSystemPlugin={en.system}
                onDuplicated={() => {
                  let e = uuidv4();
                  f((t) => [
                    ...t,
                    {
                      ...cloneValue(en),
                      system: false,
                      title: `${en.title} (Copy)`,
                      sourceUUID: null,
                      uuid: e,
                      syncedAt: null,
                      createdAt: new Date(),
                      id: e,
                    },
                  ]);
                  setSelectedUUID(e);
                  setIsEditMode(false);
                  scheduleSync();
                }}
                onCanceled={() => setIsEditMode(false)}
                onSaved={(e) => {
                  f((t) =>
                    t.map((t) =>
                      t.uuid === e.uuid
                        ? {
                            ...t,
                            ...e,
                          }
                        : t,
                    ),
                  );
                  setIsEditMode(false);
                  scheduleSync();
                }}
                showTypingMindCustomAds={true}
                key={selectedUUID}
              />
            </div>
          ) : (
            <ReactJsxRuntime.Fragment>
              <div className="flex items-center justify-between gap-4 flex-wrap shrink-0">
                <ConfigurableToggleSwitch
                  data-element-id="plugins-manager-enable-toggle"
                  allowShrink={true}
                  enabled={!!enabledPluginsMap[en.id]?.enabled}
                  setEnabled={(e) => {
                    if (
                      !isPluginAllowed(en, E.userCanUse("unlimitedPlugins")) &&
                      e
                    )
                      V(true);
                    else {
                      V(false);
                      setEnabledPluginsMap((t) => ({
                        ...t,
                        [en.id]: {
                          enabled: e,
                        },
                      }));
                    }
                  }}
                  label={
                    <h2 className="text-2xl font-semibold flex items-center justify-start gap-2 min-w-0">
                      <span className="w-8 h-8 flex items-center justify-center shrink-0">
                        <PluginIcon size="medium" plugin={en} />
                      </span>
                      <span className="truncate">{en.title}</span>
                      {getPluginFunctions(en).find(
                        (e) => "mcp" === e.implementationType,
                      ) ? (
                        <span className="shrink-0 bg-gray-200 dark:bg-gray-700 text-gray-800 dark:text-gray-200 text-xs font-medium px-1.5 py-0.5 rounded-full">
                          MCP
                        </span>
                      ) : null}
                    </h2>
                  }
                  labelOrder="last"
                  key={en.id}
                />
                {en.mcpDetails?.generated ||
                en.internalPlugin ||
                en.isOrgPlugin ||
                !isChatFeatureEnabled("addNewPlugins", chatFeatures) ? null : (
                  <div className="ms-auto flex items-center justify-end gap-2">
                    {en.system ||
                    en.mcpHttpPlugin ||
                    isSkillPlugin(en) ? null : (
                      <button
                        data-element-id="plugins-manager-share-button"
                        aria-label={i18n._({
                          id: "xy569a",
                          values: {
                            0: en.title,
                          },
                        })}
                        onClick={() => {
                          onShare(en);
                        }}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CB-kHM",
                        })}
                        className="aspect-square focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2"
                      >
                        <ShareIcon className="w-5 h-5" />
                      </button>
                    )}
                    {en.mcpHttpPlugin || isSkillPlugin(en) ? null : (
                      <button
                        data-element-id="plugins-manager-edit-button"
                        onClick={() => setIsEditMode(true)}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "CL5Gfb",
                        })}
                        className="aspect-square focus-visible:outline-slate-900 text-slate-900 dark:text-white disabled:cursor-default disabled:bg-transparent disabled:text-neutral-400 transition-colors hover:bg-slate-900/20 active:bg-slate-900/25 h-10 flex items-center justify-center rounded-xl gap-2"
                      >
                        <EditPencilIcon className="w-5 h-5" />
                      </button>
                    )}
                    {"PLUGIN_TYPE_PROVIDER_TOOL" === en.pluginType ||
                    W ? null : (
                      <ConfirmationButton
                        data-element-id="plugins-manager-uninstall-button"
                        as="div"
                        onConfirmed={ei}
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
                  </div>
                )}
              </div>
              {q ? (
                <div className="my-4 shrink-0">
                  <FeatureUpgradeNotice name={`"${en.title}" plugin`} />
                </div>
              ) : null}
              <div className="flex-1 min-h-0">
                {isSkillPlugin(en) ? (
                  <SkillResourcesTree plugin={en} key={selectedUUID} />
                ) : (
                  <PluginDetailsAndSettings plugin={en} key={selectedUUID} />
                )}
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      ) : null}
    </div>
  );
}
