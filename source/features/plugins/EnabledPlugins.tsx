import { PluginsMenu } from "./PluginsMenu.tsx";
import { getEnabledPlugins } from "./getEnabledPlugins.ts";
import { getPresetPlugins } from "./getPresetPlugins.ts";
import { enableOnlyPlugins } from "../agents/enableOnlyPlugins.ts";
import { useKeyboardShortcuts } from "../settings/appPreferences.ts";
import { usePluginPresets, useEnabledPluginsMap } from "./pluginPreferences.ts";
import { PluginIcon } from "./PluginIcon.tsx";
import { PLUGIN_TYPE_SKILL } from "../agents/skills.ts";
import { keyboardShortcuts } from "../settings/settingsDefaults.ts";
import { filterByTitleOrDescription } from "../../shared/utils/text.ts";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.ts";
import { i18n } from "@lingui/core";
import { useMemo, useRef, useState } from "react";
import { PluginsNavPluginMenuItem } from "./PluginsNavPluginMenuItem.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { OverlapRow } from "./ui/OverlapRow.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { OverlappingIconBadge } from "./ui/OverlappingIconBadge.tsx";
import type { Plugin } from "../../shared/types";

interface IsPresetActiveInput {
  preset: any;
  allPlugins: Plugin[];
  enabledPluginsMap: Record<string, { enabled: boolean }>;
}

function isPresetActive({ preset, allPlugins, enabledPluginsMap }: IsPresetActiveInput) {
  const presetPluginUUIDs = getPresetPlugins({
    preset,
    allPlugins,
  }).map((presetPlugin) => presetPlugin.uuid);
  const enabledPluginUUIDs = getEnabledPlugins({
    allPlugins,
    enabledPluginsMap,
  }).map((plugin) => plugin.uuid);
  return (
    presetPluginUUIDs.length > 0 &&
    presetPluginUUIDs.length === enabledPluginUUIDs.length &&
    presetPluginUUIDs.every((item) => enabledPluginUUIDs.includes(item))
  );
}

function getNextPresetTitle(presets: Record<string, any>[]) {
  const presetTitles = new Set(presets.map((preset) => preset.title));
  let presetNumber = presets.length + 1;
  while (presetTitles.has(`Preset ${presetNumber}`)) presetNumber += 1;
  return `Preset ${presetNumber}`;
}

function usePluginPresetSelection({
  allPlugins = [],
  unavailablePluginUUIDs = [],
}: { allPlugins?: Plugin[]; unavailablePluginUUIDs?: string[] } = {}) {
  const [pluginPresets, setPluginPresets] = usePluginPresets([]);
  const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
  const matchingPlugins = allPlugins.filter(
    (plugin) => !unavailablePluginUUIDs.includes(plugin.uuid),
  );
  return {
    pluginPresets,
    enabledPluginUUIDs: getEnabledPlugins({
      allPlugins,
      enabledPluginsMap,
    }).map((plugin) => plugin.uuid),
    nextPresetTitle: getNextPresetTitle(pluginPresets),
    savePreset: (chosenPreset: any) => {
      setPluginPresets((previousPluginPresets) =>
        previousPluginPresets.some(
          (previousPluginPreset) => previousPluginPreset.id === chosenPreset.id,
        )
          ? previousPluginPresets.map((previousPluginPreset) =>
              previousPluginPreset.id === chosenPreset.id ? chosenPreset : previousPluginPreset,
            )
          : [...previousPluginPresets, chosenPreset],
      );
    },
    deletePreset: (previousPluginPresetID: string) => {
      setPluginPresets((previousPluginPresets) =>
        previousPluginPresets.filter(
          (previousPluginPreset) => previousPluginPreset.id !== previousPluginPresetID,
        ),
      );
    },
    applyPreset: (preset: any) => {
      const presetPluginIDs = getPresetPlugins({
        preset,
        allPlugins: matchingPlugins,
      }).map((presetPlugin) => presetPlugin.id);
      setEnabledPluginsMap((enabledPluginsMap) =>
        enableOnlyPlugins({
          enabledPluginsMap,
          pluginIDs: presetPluginIDs,
        }),
      );
    },
    disableAllPlugins: () => {
      setEnabledPluginsMap((enabledPluginsMap) =>
        enableOnlyPlugins({
          enabledPluginsMap,
          pluginIDs: [],
        }),
      );
    },
    getPresetState: (preset: any) => {
      const presetPlugins = getPresetPlugins({
        preset,
        allPlugins,
      });
      const enabledPresetPlugins = getPresetPlugins({
        preset,
        allPlugins: matchingPlugins,
      });
      const disabledReason =
        presetPlugins.length === 0
          ? i18n._({
              id: "CBTBO3" /* No installed plugins in this preset */,
            })
          : enabledPresetPlugins.length === 0
            ? i18n._({
                id: "U0O0Es" /* Not supported by the selected model */,
              })
            : null;
      return {
        members: presetPlugins,
        disabledReason,
        active: isPresetActive({
          preset,
          allPlugins: matchingPlugins,
          enabledPluginsMap,
        }),
      };
    },
  };
}

interface EnabledPluginsProps {
  onOpenPluginSettings: (event: Plugin) => void;
  allowModifyPlugins: boolean;
  hidePluginsOnMobile?: boolean;
  characterAssignedPlugins: ArrayLike<unknown> | Record<string, unknown>;
  inactive: boolean;
  availableProviderToolIDs: string[];
  selectedMultimodelIDs: string[];
  getModelInfo: any;
}

export function EnabledPlugins({
  onOpenPluginSettings,
  allowModifyPlugins,
  hidePluginsOnMobile,
  characterAssignedPlugins,
  inactive,
  availableProviderToolIDs,
  selectedMultimodelIDs,
  getModelInfo,
}: EnabledPluginsProps) {
  const {
    allPlugins,
    activatePlugins,
    setActivatePlugins,
    readyToUsePlugins,
    userPluginSettings,
    enabledPluginsMap,
    setEnabledPluginsMap,
  } = useAvailablePlugins();
  const [searchKeyword, setSearchKeyword] = useState("");
  const [enabledPluginsOnOpen, setEnabledPluginsOnOpen] = useState(enabledPluginsMap);
  const searchInputRef = useRef<HTMLInputElement | null>(null);
  const [savedShortcuts] = useKeyboardShortcuts(keyboardShortcuts);
  const [preset, setPreset] = useState<{ title: string; pluginUUIDs: string[] } | null>(null);
  const matchingPlugins = useMemo(
    () =>
      [...filterByTitleOrDescription(allPlugins, searchKeyword)].sort(
        (left, right) => Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
      ),
    [allPlugins, searchKeyword],
  );
  const enabledPlugins = useMemo(
    () => matchingPlugins.filter((item) => enabledPluginsOnOpen[item.id]?.enabled),
    [matchingPlugins, enabledPluginsOnOpen],
  );
  const items = useMemo(
    () => matchingPlugins.filter((item) => !enabledPluginsOnOpen[item.id]?.enabled),
    [matchingPlugins, enabledPluginsOnOpen],
  );
  const providerPlugins = useMemo(
    () => items.filter((item) => item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
    [items],
  );
  const availableToolIDs = useMemo(
    () =>
      new Set(
        Array.isArray(availableProviderToolIDs) ? availableProviderToolIDs.filter(Boolean) : [],
      ),
    [availableProviderToolIDs],
  );
  const getTitles = (providerToolID: string | undefined) =>
    selectedMultimodelIDs?.length && getModelInfo && providerToolID
      ? selectedMultimodelIDs
          .map((selectedMultimodelID) => getModelInfo(selectedMultimodelID))
          .filter(Boolean)
          .filter(
            (item) =>
              !(Array.isArray(item.providerTools) ? item.providerTools : []).includes(
                providerToolID,
              ),
          )
          .map((item) => item.title || item.id)
      : [];
  const unavailablePluginUUIDs = allPlugins
    .filter(
      (plugin) =>
        plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
        getTitles(plugin.providerToolID).length > 0,
    )
    .map((plugin) => plugin.uuid);
  const {
    pluginPresets,
    enabledPluginUUIDs,
    nextPresetTitle,
    savePreset,
    deletePreset,
    applyPreset,
    disableAllPlugins,
    getPresetState,
  } = usePluginPresetSelection({
    allPlugins,
    unavailablePluginUUIDs,
  });
  const startNewPreset = () =>
    setPreset({
      title: nextPresetTitle,
      pluginUUIDs: enabledPluginUUIDs,
    });
  const matchingPluginPresets = useMemo(() => {
    const lowerCased = searchKeyword.trim().toLowerCase();
    return pluginPresets.filter((pluginPreset) =>
      pluginPreset.title.toLowerCase().includes(lowerCased),
    );
  }, [pluginPresets, searchKeyword]);
  const mcpPlugins = useMemo(
    () =>
      items.filter(
        (item) =>
          item.pluginType === "PLUGIN_TYPE_MCP" || item.pluginType === "PLUGIN_TYPE_MCP_HTTP",
      ),
    [items],
  );
  const skillPlugins = useMemo(
    () => items.filter((item) => item.pluginType === PLUGIN_TYPE_SKILL),
    [items],
  );
  const otherPlugins = useMemo(
    () =>
      items.filter(
        (item) =>
          item.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
          item.pluginType !== "PLUGIN_TYPE_MCP" &&
          item.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
          item.pluginType !== PLUGIN_TYPE_SKILL,
      ),
    [items],
  );
  const shortcuts = {
    ...keyboardShortcuts,
    ...savedShortcuts,
  };
  const renderPluginGroup = (groupPlugins: unknown[]) => {
    const previewPlugins = groupPlugins.slice(0, 3).reverse();
    return (
      <Row data-element="enabled-plugins-indicator" gapX="1.5" grayscale={inactive}>
        <OverlapRow>
          {previewPlugins.map((plugin: any) => {
            const isUnsupportedProviderTool =
              plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
              plugin.providerToolID &&
              !availableToolIDs.has(plugin.providerToolID);
            return (
              <OverlappingIconBadge
                data-element-id="enabled-plugin-icon"
                data-element-key={plugin.uuid}
                opacity={isUnsupportedProviderTool ? "half" : undefined}
                key={plugin.uuid}
              >
                <PluginIcon plugin={plugin} size="extra-small" />
              </OverlappingIconBadge>
            );
          })}
        </OverlapRow>
        {groupPlugins.length > 3 && (
          <Text data-element-id="enabled-plugins-count" tone="strong" scale="sm" leading="none">
            +{groupPlugins.length - 3}
          </Text>
        )}
      </Row>
    );
  };
  const renderPluginsNavPluginMenuItem = (plugin: Plugin) => {
    const titles =
      plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" ? getTitles(plugin.providerToolID) : [];
    return (
      <PluginsNavPluginMenuItem
        plugin={plugin}
        enabledPluginsMap={enabledPluginsMap}
        userPluginSettings={userPluginSettings}
        activatePlugins={activatePlugins}
        onOpenPluginSettings={onOpenPluginSettings}
        setEnabledPluginsMap={setEnabledPluginsMap}
        disabled={titles.length > 0}
        disabledReason={
          titles.length > 0
            ? i18n._({
                id: "bslhtr" /* Not supported by: {0} */,
                values: {
                  0: titles.join(", "),
                },
              })
            : ""
        }
        key={plugin.uuid}
      />
    );
  };
  const assignedPlugins = (characterAssignedPlugins ? Object.values(characterAssignedPlugins) : [])
    .filter(Boolean)
    .filter((item: any) => item.id);
  return (
    <PluginsMenu
      hidePluginsOnMobile={hidePluginsOnMobile}
      preset={preset!}
      setPreset={setPreset}
      allPlugins={allPlugins}
      savePreset={savePreset}
      deletePreset={deletePreset}
      activatePlugins={activatePlugins}
      assignedPlugins={assignedPlugins}
      renderPluginGroup={renderPluginGroup}
      readyToUsePlugins={readyToUsePlugins}
      setEnabledPluginsOnOpen={setEnabledPluginsOnOpen}
      enabledPluginsMap={enabledPluginsMap}
      searchInputRef={searchInputRef}
      allowModifyPlugins={allowModifyPlugins}
      searchKeyword={searchKeyword}
      setSearchKeyword={setSearchKeyword}
      enabledPluginUUIDs={enabledPluginUUIDs}
      disableAllPlugins={disableAllPlugins}
      startNewPreset={startNewPreset}
      pluginPresets={pluginPresets}
      matchingPluginPresets={matchingPluginPresets}
      getPresetState={getPresetState}
      applyPreset={applyPreset}
      enabledPlugins={enabledPlugins}
      renderPluginsNavPluginMenuItem={renderPluginsNavPluginMenuItem}
      otherPlugins={otherPlugins}
      mcpPlugins={mcpPlugins}
      skillPlugins={skillPlugins}
      providerPlugins={providerPlugins}
      plugins={matchingPlugins}
      inactive={inactive}
      onOpenPluginSettings={onOpenPluginSettings}
      shortcuts={shortcuts}
      setActivatePlugins={setActivatePlugins}
    />
  );
}
