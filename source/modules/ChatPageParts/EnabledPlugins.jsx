import { PluginsNavMenuButton } from "./EnabledPluginsViews/PluginsNavMenuButton.jsx";
import {
  useKeyboardShortcuts5,
  usePluginPresets,
  useEnabledPluginsMap,
  getEnabledPlugins,
  getPresetPlugins,
  handleEnabledPluginsMapPluginIDs,
} from "../ChatPage.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import {
  PLUGIN_TYPE_SKILL,
  keyboardShortcuts,
  filterByTitleOrDescription,
} from "../ChatUtilities.jsx";
import { useAvailablePlugins } from "../agents/SkillArchiveUtilities.jsx";
import { i18n } from "@lingui/core";
import { useMemo, useRef, useState } from "react";
import { PluginsNavPluginMenuItem } from "./PluginsNavPluginMenuItem.jsx";
import "./PluginPresetDialog.jsx";
import "./PluginPresetMenuItem.jsx";
import { Row } from "../components/ui/Row.jsx";
import { OverlapRow } from "../components/common/OverlapRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function EnabledPlugins({
  onOpenPluginSettings,
  allowModifyPlugins,
  hidePluginsOnMobile,
  characterAssignedPlugins,
  inactive,
  availableProviderToolIDs,
  selectedMultimodelIDs,
  getModelInfo,
}) {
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
  const [enabledPluginsOnOpen, setEnabledPluginsOnOpen] =
    useState(enabledPluginsMap);
  const ref = useRef(null);
  const [keyboardShortcuts5] = useKeyboardShortcuts5(keyboardShortcuts);
  const [preset, setPreset] = useState(null);
  const _ = useMemo(
    () =>
      [...filterByTitleOrDescription(allPlugins, searchKeyword)].sort(
        (left, right) =>
          Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
      ),
    [allPlugins, searchKeyword],
  );
  const enabledPlugins = useMemo(
    () => _.filter((item) => enabledPluginsOnOpen[item.id]?.enabled),
    [_, enabledPluginsOnOpen],
  );
  const items = useMemo(
    () => _.filter((item) => !enabledPluginsOnOpen[item.id]?.enabled),
    [_, enabledPluginsOnOpen],
  );
  const providerPlugins = useMemo(
    () =>
      items.filter((item) => item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
    [items],
  );
  const availableToolIDs = useMemo(
    () =>
      new Set(
        Array.isArray(availableProviderToolIDs)
          ? availableProviderToolIDs.filter(Boolean)
          : [],
      ),
    [availableProviderToolIDs],
  );
  const getTitles = (providerToolID) =>
    selectedMultimodelIDs?.length && getModelInfo && providerToolID
      ? selectedMultimodelIDs
          .map((selectedMultimodelID) => getModelInfo(selectedMultimodelID))
          .filter(Boolean)
          .filter(
            (item) =>
              !(
                Array.isArray(item.providerTools) ? item.providerTools : []
              ).includes(providerToolID),
          )
          .map((item) => item.title || item.id)
      : [];
  const mapped = allPlugins
    .filter(
      (allPlugin) =>
        allPlugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
        getTitles(allPlugin.providerToolID).length > 0,
    )
    .map((allPlugin) => allPlugin.uuid);
  const {
    pluginPresets,
    enabledPluginUUIDs,
    nextPresetTitle,
    savePreset,
    deletePreset,
    applyPreset,
    disableAllPlugins,
    getPresetState,
  } = (({ allPlugins = [], unavailablePluginUUIDs = [] } = {}) => {
    const [pluginPresets, setPluginPresets] = usePluginPresets([]);
    const [enabledPluginsMap, setEnabledPluginsMap] = useEnabledPluginsMap({});
    const filtered = allPlugins.filter(
      (plugin) => !unavailablePluginUUIDs.includes(plugin.uuid),
    );
    return {
      pluginPresets,
      enabledPluginUUIDs: getEnabledPlugins({
        allPlugins,
        enabledPluginsMap,
      }).map((plugin) => plugin.uuid),
      nextPresetTitle: ((presets) => {
        const set = new Set(presets.map((item) => item.title));
        let amount = presets.length + 1;
        for (; set.has(`Preset ${amount}`); ) amount += 1;
        return `Preset ${amount}`;
      })(pluginPresets),
      savePreset: (chosenPreset) => {
        setPluginPresets((previousPluginPresets) =>
          previousPluginPresets.some(
            (previousPluginPreset) =>
              previousPluginPreset.id === chosenPreset.id,
          )
            ? previousPluginPresets.map((previousPluginPreset) =>
                previousPluginPreset.id === chosenPreset.id
                  ? chosenPreset
                  : previousPluginPreset,
              )
            : [...previousPluginPresets, chosenPreset],
        );
      },
      deletePreset: (previousPluginPresetID) => {
        setPluginPresets((previousPluginPresets) =>
          previousPluginPresets.filter(
            (previousPluginPreset) =>
              previousPluginPreset.id !== previousPluginPresetID,
          ),
        );
      },
      applyPreset: (preset) => {
        const mapped = getPresetPlugins({
          preset,
          allPlugins: filtered,
        }).map((presetPlugin) => presetPlugin.id);
        setEnabledPluginsMap((enabledPluginsMap) =>
          handleEnabledPluginsMapPluginIDs({
            enabledPluginsMap,
            pluginIDs: mapped,
          }),
        );
      },
      disableAllPlugins: () => {
        setEnabledPluginsMap((enabledPluginsMap) =>
          handleEnabledPluginsMapPluginIDs({
            enabledPluginsMap,
            pluginIDs: [],
          }),
        );
      },
      getPresetState: (preset) => {
        const presetPlugins = getPresetPlugins({
          preset,
          allPlugins,
        });
        const presetPlugins2 = getPresetPlugins({
          preset,
          allPlugins: filtered,
        });
        const disabledReason =
          presetPlugins.length === 0
            ? i18n._({
                id: "CBTBO3" /* No installed plugins in this preset */,
              })
            : presetPlugins2.length === 0
              ? i18n._({
                  id: "U0O0Es" /* Not supported by the selected model */,
                })
              : null;
        return {
          members: presetPlugins,
          disabledReason,
          active: (({ preset, allPlugins, enabledPluginsMap }) => {
            const mapped = getPresetPlugins({
              preset,
              allPlugins,
            }).map((presetPlugin) => presetPlugin.uuid);
            const mapped3 = getEnabledPlugins({
              allPlugins,
              enabledPluginsMap,
            }).map((plugin) => plugin.uuid);
            return (
              mapped.length > 0 &&
              mapped.length === mapped3.length &&
              mapped.every((item) => mapped3.includes(item))
            );
          })({
            preset,
            allPlugins: filtered,
            enabledPluginsMap,
          }),
        };
      },
    };
  })({
    allPlugins,
    unavailablePluginUUIDs: mapped,
  });
  const handleGlobal = () =>
    setPreset({
      title: nextPresetTitle,
      pluginUUIDs: enabledPluginUUIDs,
    });
  const getPluginPresets = useMemo(() => {
    const lowerCased = searchKeyword.trim().toLowerCase();
    return pluginPresets.filter((pluginPreset) =>
      pluginPreset.title.toLowerCase().includes(lowerCased),
    );
  }, [pluginPresets, searchKeyword]);
  const mcpPlugins = useMemo(
    () =>
      items.filter(
        (item) =>
          item.pluginType === "PLUGIN_TYPE_MCP" ||
          item.pluginType === "PLUGIN_TYPE_MCP_HTTP",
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
  const options = {
    ...keyboardShortcuts,
    ...keyboardShortcuts5,
  };
  const Component = (props) => {
    const reversed = props.slice(0, 3).reverse();
    return (
      <Row
        data-element="enabled-plugins-indicator"
        gapX="1.5"
        grayscale={inactive}
      >
        <OverlapRow>
          {reversed.map((plugin) => {
            const matches =
              plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
              plugin.providerToolID &&
              !availableToolIDs.has(plugin.providerToolID);
            return (
              <Stack
                data-element-id="enabled-plugin-icon"
                data-element-key={plugin.uuid}
                ringLine="white"
                layout="row"
                align="center"
                justify="center"
                rounded="full"
                fill="slatePlain"
                layer="10"
                opacity={matches ? "half" : undefined}
                className="p-[3px] dark:bg-slate-800"
                key={plugin.uuid}
              >
                <PluginIcon plugin={plugin} size="extra-small" />
              </Stack>
            );
          })}
        </OverlapRow>
        {props.length > 3 && (
          <Text
            data-element-id="enabled-plugins-count"
            tone="strong"
            scale="sm"
            leading="none"
          >
            +{props.length - 3}
          </Text>
        )}
      </Row>
    );
  };
  const renderPluginsNavPluginMenuItem = (plugin) => {
    const titles =
      plugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"
        ? getTitles(plugin.providerToolID)
        : [];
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
  const filtered = (
    characterAssignedPlugins ? Object.values(characterAssignedPlugins) : []
  )
    .filter(Boolean)
    .filter((item) => item.id);
  return (
    <PluginsNavMenuButton
      hidePluginsOnMobile={hidePluginsOnMobile}
      preset={preset}
      setPreset={setPreset}
      allPlugins={allPlugins}
      savePreset={savePreset}
      deletePreset={deletePreset}
      activatePlugins={activatePlugins}
      filtered={filtered}
      renderPluginGroup={Component}
      readyToUsePlugins={readyToUsePlugins}
      setEnabledPluginsOnOpen={setEnabledPluginsOnOpen}
      enabledPluginsMap={enabledPluginsMap}
      y={ref}
      allowModifyPlugins={allowModifyPlugins}
      searchKeyword={searchKeyword}
      setText={setSearchKeyword}
      enabledPluginUUIDs={enabledPluginUUIDs}
      disableAllPlugins={disableAllPlugins}
      handleGlobal={handleGlobal}
      pluginPresets={pluginPresets}
      getPluginPresets={getPluginPresets}
      getPresetState={getPresetState}
      applyPreset={applyPreset}
      enabledPlugins={enabledPlugins}
      renderPluginsNavPluginMenuItem={renderPluginsNavPluginMenuItem}
      otherPlugins={otherPlugins}
      mcpPlugins={mcpPlugins}
      skillPlugins={skillPlugins}
      providerPlugins={providerPlugins}
      plugins={_}
      inactive={inactive}
      onOpenPluginSettings={onOpenPluginSettings}
      shortcuts={options}
      setActivatePlugins={setActivatePlugins}
    />
  );
}
