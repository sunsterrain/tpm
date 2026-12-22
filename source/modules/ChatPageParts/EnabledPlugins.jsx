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
import { PLUGIN_TYPE_SKILL } from "../ChatUtilities.jsx";
import {
  keyboardShortcuts,
  filterByTitleOrDescription,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { SkillArchiveUtilities } from "../agents/SkillArchiveUtilities.jsx";
import { i18n } from "@lingui/core";
import * as React from "react";
import { PluginsNavPluginMenuItemView } from "./PluginsNavPluginMenuItemView.jsx";
import "react/jsx-runtime";
import "./PluginPresetDialog.jsx";
import "./PluginPresetMenuItemView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { OverlapRow } from "../components/common/OverlapRow.jsx";
import { Text } from "../components/ui/Text.jsx";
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
  let {
      allPlugins,
      activatePlugins,
      setActivatePlugins,
      readyToUsePlugins,
      userPluginSettings,
      enabledPluginsMap,
      setEnabledPluginsMap,
    } = SkillArchiveUtilities(),
    [text, setText] = React.useState(""),
    [state, setState] = React.useState(enabledPluginsMap),
    ref = React.useRef(null),
    [keyboardShortcuts5] = useKeyboardShortcuts5(keyboardShortcuts),
    [preset, setPreset] = React.useState(null),
    _ = React.useMemo(
      () =>
        [...filterByTitleOrDescription(allPlugins, text)].sort(
          (left, right) =>
            Number(!!right.internalPlugin) - Number(!!left.internalPlugin),
        ),
      [allPlugins, text],
    ),
    value = React.useMemo(
      () => _.filter((item) => state[item.id]?.enabled),
      [_, state],
    ),
    items = React.useMemo(
      () => _.filter((item) => !state[item.id]?.enabled),
      [_, state],
    ),
    value2 = React.useMemo(
      () =>
        items.filter((item) => item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"),
      [items],
    ),
    value3 = React.useMemo(
      () =>
        new Set(
          Array.isArray(availableProviderToolIDs)
            ? availableProviderToolIDs.filter(Boolean)
            : [],
        ),
      [availableProviderToolIDs],
    ),
    callback = (providerToolID) =>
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
        : [],
    mapped = allPlugins
      .filter(
        (allPlugin) =>
          allPlugin.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
          callback(allPlugin.providerToolID).length > 0,
      )
      .map((item) => item.uuid),
    {
      pluginPresets,
      enabledPluginUUIDs,
      nextPresetTitle,
      savePreset,
      deletePreset,
      applyPreset,
      disableAllPlugins,
      getPresetState,
    } = (({
      allPlugins: allPlugins2 = [],
      unavailablePluginUUIDs = [],
    } = {}) => {
      let [value4, setPluginPresets] = usePluginPresets([]),
        [value5, callback2] = useEnabledPluginsMap({}),
        filtered = allPlugins2.filter(
          (item) => !unavailablePluginUUIDs.includes(item.uuid),
        );
      return {
        pluginPresets: value4,
        enabledPluginUUIDs: getEnabledPlugins({
          allPlugins: allPlugins2,
          enabledPluginsMap: value5,
        }).map((item) => item.uuid),
        nextPresetTitle: ((items2) => {
          let set = new Set(items2.map((item) => item.title)),
            amount = items2.length + 1;
          for (; set.has(`Preset ${amount}`); ) amount += 1;
          return `Preset ${amount}`;
        })(value4),
        savePreset: (value6) => {
          setPluginPresets((previousPluginPresets) =>
            previousPluginPresets.some(
              (previousPluginPreset) => previousPluginPreset.id === value6.id,
            )
              ? previousPluginPresets.map((previousPluginPreset) =>
                  previousPluginPreset.id === value6.id
                    ? value6
                    : previousPluginPreset,
                )
              : [...previousPluginPresets, value6],
          );
        },
        deletePreset: (value6) => {
          setPluginPresets((previousPluginPresets) =>
            previousPluginPresets.filter(
              (previousPluginPreset) => previousPluginPreset.id !== value6,
            ),
          );
        },
        applyPreset: (value6) => {
          let mapped2 = getPresetPlugins({
            preset: value6,
            allPlugins: filtered,
          }).map((item) => item.id);
          callback2((value7) =>
            handleEnabledPluginsMapPluginIDs({
              enabledPluginsMap: value7,
              pluginIDs: mapped2,
            }),
          );
        },
        disableAllPlugins: () => {
          callback2((value6) =>
            handleEnabledPluginsMapPluginIDs({
              enabledPluginsMap: value6,
              pluginIDs: [],
            }),
          );
        },
        getPresetState: (value6) => {
          let presetPlugins = getPresetPlugins({
              preset: value6,
              allPlugins: allPlugins2,
            }),
            presetPlugins2 = getPresetPlugins({
              preset: value6,
              allPlugins: filtered,
            }),
            value7 =
              presetPlugins.length === 0
                ? i18n._({
                    id: "CBTBO3",
                  })
                : presetPlugins2.length === 0
                  ? i18n._({
                      id: "U0O0Es",
                    })
                  : null;
          return {
            members: presetPlugins,
            disabledReason: value7,
            active: (({
              preset: preset2,
              allPlugins: allPlugins3,
              enabledPluginsMap: enabledPluginsMap2,
            }) => {
              let mapped2 = getPresetPlugins({
                  preset: preset2,
                  allPlugins: allPlugins3,
                }).map((item) => item.uuid),
                mapped3 = getEnabledPlugins({
                  allPlugins: allPlugins3,
                  enabledPluginsMap: enabledPluginsMap2,
                }).map((item) => item.uuid);
              return (
                mapped2.length > 0 &&
                mapped2.length === mapped3.length &&
                mapped2.every((item) => mapped3.includes(item))
              );
            })({
              preset: value6,
              allPlugins: filtered,
              enabledPluginsMap: value5,
            }),
          };
        },
      };
    })({
      allPlugins,
      unavailablePluginUUIDs: mapped,
    }),
    helper = () =>
      setPreset({
        title: nextPresetTitle,
        pluginUUIDs: enabledPluginUUIDs,
      }),
    value8 = React.useMemo(() => {
      let lowerCased = text.trim().toLowerCase();
      return pluginPresets.filter((pluginPreset) =>
        pluginPreset.title.toLowerCase().includes(lowerCased),
      );
    }, [pluginPresets, text]),
    value9 = React.useMemo(
      () =>
        items.filter(
          (item) =>
            item.pluginType === "PLUGIN_TYPE_MCP" ||
            item.pluginType === "PLUGIN_TYPE_MCP_HTTP",
        ),
      [items],
    ),
    value10 = React.useMemo(
      () => items.filter((item) => item.pluginType === PLUGIN_TYPE_SKILL),
      [items],
    ),
    value11 = React.useMemo(
      () =>
        items.filter(
          (item) =>
            item.pluginType !== "PLUGIN_TYPE_PROVIDER_TOOL" &&
            item.pluginType !== "PLUGIN_TYPE_MCP" &&
            item.pluginType !== "PLUGIN_TYPE_MCP_HTTP" &&
            item.pluginType !== PLUGIN_TYPE_SKILL,
        ),
      [items],
    ),
    options = {
      ...keyboardShortcuts,
      ...keyboardShortcuts5,
    },
    Component = (props) => {
      let reversed = props.slice(0, 3).reverse();
      return (
        <Stack
          data-element="enabled-plugins-indicator"
          layout="row"
          align="center"
          gapX="1.5"
          className={joinClassNames(inactive ? "grayscale" : "")}
        >
          <OverlapRow>
            {reversed.map((item) => {
              let matches =
                item.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL" &&
                item.providerToolID &&
                !value3.has(item.providerToolID);
              return (
                <div
                  data-element-id="enabled-plugin-icon"
                  data-element-key={item.uuid}
                  className={joinClassNames(
                    "p-[3px] flex items-center justify-center rounded-full bg-slate-200 ring-1 ring-white dark:bg-slate-800 dark:ring-white/10 z-10",
                    matches ? "opacity-50" : "",
                  )}
                  key={item.uuid}
                >
                  <PluginIcon plugin={item} size="extra-small" />
                </div>
              );
            })}
          </OverlapRow>
          {props.length > 3 && (
            <Text
              data-element-id="enabled-plugins-count"
              tone="strong"
              scale="sm"
              className="leading-none"
            >
              +{props.length - 3}
            </Text>
          )}
        </Stack>
      );
    },
    Component2 = (props) => {
      let items2 =
        props.pluginType === "PLUGIN_TYPE_PROVIDER_TOOL"
          ? callback(props.providerToolID)
          : [];
      return (
        <PluginsNavPluginMenuItemView
          plugin={props}
          enabledPluginsMap={enabledPluginsMap}
          userPluginSettings={userPluginSettings}
          activatePlugins={activatePlugins}
          onOpenPluginSettings={onOpenPluginSettings}
          setEnabledPluginsMap={setEnabledPluginsMap}
          disabled={items2.length > 0}
          disabledReason={
            items2.length > 0
              ? i18n._({
                  id: "bslhtr",
                  values: {
                    0: items2.join(", "),
                  },
                })
              : ""
          }
          key={props.uuid}
        />
      );
    },
    filtered2 = (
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
      Z={filtered2}
      Y={Component}
      readyToUsePlugins={readyToUsePlugins}
      w={setState}
      enabledPluginsMap={enabledPluginsMap}
      y={ref}
      allowModifyPlugins={allowModifyPlugins}
      b={text}
      j={setText}
      enabledPluginUUIDs={enabledPluginUUIDs}
      disableAllPlugins={disableAllPlugins}
      q={helper}
      pluginPresets={pluginPresets}
      W={value8}
      getPresetState={getPresetState}
      applyPreset={applyPreset}
      O={value}
      J={Component2}
      K={value11}
      H={value9}
      G={value10}
      L={value2}
      _={_}
      inactive={inactive}
      onOpenPluginSettings={onOpenPluginSettings}
      V={options}
      setActivatePlugins={setActivatePlugins}
    />
  );
}
