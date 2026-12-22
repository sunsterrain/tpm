import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { JoinClassNames } from "../ui/JoinClassNames.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ChecklistIcon } from "../icons/ChecklistIcon.jsx";
import {
  skillCatalog,
  LeadingHiddenView,
  SearchExpandButtonView,
  PluginsView,
} from "../Plugins.jsx";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { PluginIcon } from "../plugins/PluginIcon.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { SkillsStoreItemView } from "./SkillsStoreItemView.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { EmptyStateText } from "../components/common/EmptyStateText.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function SkillsStoreSelectMultipleButtonView({
  onSelected,
  installedUUIDs,
  onSelectSingleUUID,
  allPlugins,
  onAddSkill,
  onLoginCloudSync,
  hideTitle = false,
  headerLeading,
  embedded = false,
  searchQuery,
  onDetailChange,
  onAddNew,
  locked = false,
}) {
  let uuid,
    uuid2,
    { _: _10 } = useLingui(),
    [plugin, setPlugin] = React.useState(null),
    [_, callback] = React.useState([]),
    [text, setText] = React.useState(""),
    value = searchQuery ?? text,
    [multiSelectMode, setMultiSelectMode] = React.useState(false),
    [state, setState] = React.useState(() => new Set()),
    ref = React.useRef(true);
  React.useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  let callback2 = async (items, value2) => {
      if (!items || items.length === 0) return false;
      setState((previousState) => {
        let set = new Set(previousState);
        items.forEach((item) => set.add(item));
        return set;
      });
      try {
        await onSelected(items, {
          ...value2,
          onSignInRequired: onLoginCloudSync,
          throwOnError: true,
        });
        return true;
      } catch {
        return false;
      } finally {
        ref.current &&
          setState((previousState) => {
            let set = new Set(previousState);
            items.forEach((item) => set.delete(item));
            return set;
          });
      }
    },
    isDisabled = state.size > 0,
    filtered = skillCatalog.filter(
      (item) => !installedUUIDs.includes(item.uuid),
    ),
    items2 = React.useMemo(() => {
      let items = multiSelectMode ? filtered : skillCatalog;
      if (value === "") return items;
      let lowerCased = value.toLowerCase();
      return items.filter(
        (item) =>
          (item.title || "").toLowerCase().includes(lowerCased) ||
          (item.skill?.description || "").toLowerCase().includes(lowerCased),
      );
    }, [value, multiSelectMode, filtered]),
    value3 = (
      <Button
        data-element-id="skills-store-select-multiple-button"
        type="button"
        onClick={() => setMultiSelectMode(true)}
        variant="menu"
        rounded="xl"
        layout="rowCenter"
        transition="colors"
        box="square"
        noShrink
        className="h-10"
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </Button>
    ),
    value4 = onAddSkill ? (
      <ThemedButton
        data-element-id="skills-store-add-button"
        onClick={() => onAddSkill()}
        className="sm:w-fit w-full max-w-sm whitespace-nowrap"
      >
        <PlusIcon className="w-4 h-4 shrink-0" />
        <span>
          <Trans id="GBQjiV" />
        </span>
      </ThemedButton>
    ) : null;
  return (
    <Stack
      layout="column"
      className={JoinClassNames(embedded && !plugin ? "" : "h-full min-h-0")}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="PCSkw2" />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <ReactJsxRuntime.Fragment>
            <SearchExpandButtonView
              data-element-id="skills-store-search-input"
              type="search"
              placeholder={_10({
                id: "A1taO8",
              })}
              value={value}
              onChange={(event) => setText(event.target.value)}
              containerClassName={JoinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {value3}
            {value4}
          </ReactJsxRuntime.Fragment>
        )}
      </LeadingHiddenView>
      {plugin ? (
        <Stack grow minHeightZero layout="column">
          <Stack
            layout="wrap"
            align="center"
            justify="between"
            gap="2"
            noShrink
            pb="4"
            className={JoinClassNames(headerLeading ? "pt-4" : "")}
          >
            <Stack layout="row" align="center" gap="2" textSize="base">
              <Button
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setPlugin(null);
                  onDetailChange?.(false);
                }}
                variant="linkMuted"
              >
                <Trans id="PCSkw2" />
              </Button>
              <Text tone="body">/</Text>
              <Stack layout="row" align="center" justify="start" gap="2">
                <PluginIcon plugin={plugin} size="small" />
                <Text as="p" tone="strong" weight="semibold">
                  {plugin.title}
                </Text>
              </Stack>
            </Stack>
            <ThemedButton
              data-element-id="skills-store-detail-install-button"
              onClick={async () => {
                await callback2([plugin.uuid], {
                  openSettings: true,
                });
              }}
              type="button"
              theme="slate"
              disabled={((uuid = plugin.uuid), state.has(uuid))}
            >
              {((uuid2 = plugin.uuid), state.has(uuid2)) ? (
                <LoadingSpinner className="w-4 h-4 shrink-0" />
              ) : (
                <PlusIcon className="w-4 h-4 shrink-0" />
              )}
              <Trans id="TKQ7K-" />
            </ThemedButton>
          </Stack>
          <SkillResourcesTree plugin={plugin} />
        </Stack>
      ) : (
        <Stack
          grow
          overflow="yAuto"
          minHeightZero
          scrollbar
          layout="column"
          gap="4"
        >
          {multiSelectMode ? (
            <Stack layout="row" align="center" gap="8">
              <LabeledCheckbox
                data-element-id="skills-store-select-all-checkbox"
                checked={_.length === items2.length}
                onChange={() => {
                  _.length === items2.length
                    ? callback([])
                    : callback(items2.map((item) => item.uuid));
                }}
                label={_10({
                  id: "wgNoIs",
                })}
                disabled={isDisabled}
              />
              <Stack
                layout="row"
                align="center"
                justify="center"
                gap="2"
                className="whitespace-nowrap"
              >
                <ThemedButton
                  data-element-id="skills-store-install-selected-button"
                  onClick={async () => {
                    if ((await callback2(_)) && ref.current) {
                      callback([]);
                      setMultiSelectMode(false);
                    }
                  }}
                  type="button"
                  disabled={_.length === 0 || isDisabled}
                  theme="green"
                >
                  {isDisabled ? (
                    <LoadingSpinner className="text-white" />
                  ) : null}
                  <span>
                    {isDisabled ? null : (
                      <ReactJsxRuntime.Fragment>
                        <Trans id="TKQ7K-" />
                        {" ("}
                        {_.length})
                      </ReactJsxRuntime.Fragment>
                    )}
                  </span>
                </ThemedButton>
                <ThemedButton
                  data-element-id="skills-store-cancel-select-button"
                  onClick={() => {
                    callback([]);
                    setMultiSelectMode(false);
                  }}
                  type="button"
                  theme="white"
                  disabled={isDisabled}
                >
                  <span>
                    <Trans id="dEgA5A" />
                  </span>
                </ThemedButton>
              </Stack>
            </Stack>
          ) : null}
          <ContainerBox overflow="auto">
            {value && items2.length === 0 ? (
              <EmptyStateText>
                <Trans id="RLsYrv" />"{value}"
              </EmptyStateText>
            ) : null}
            <ResponsiveGrid
              columns={{
                base: 1,
                "@750": 2,
                "@1000": 3,
                "@1500": 4,
              }}
              gap={4}
            >
              {items2.map((item) => {
                let uuid3;
                return (
                  <SkillsStoreItemView
                    plugin={item}
                    installed={installedUUIDs.includes(item.uuid)}
                    installing={((uuid3 = item.uuid), state.has(uuid3))}
                    multiSelectMode={multiSelectMode}
                    checked={_.includes(item.uuid)}
                    onCardClick={() => {
                      let value2;
                      if (
                        (value2 = allPlugins?.find(
                          (allPlugin) =>
                            allPlugin.sourceUUID === item.uuid ||
                            allPlugin.uuid === item.uuid,
                        ))
                      )
                        onSelectSingleUUID(value2.uuid);
                      else {
                        setPlugin(item);
                        onDetailChange?.(true);
                      }
                    }}
                    onCheckboxChange={() => {
                      var uuid4;
                      uuid4 = item.uuid;
                      return void callback((items) =>
                        items.includes(uuid4)
                          ? items.filter((item2) => item2 !== uuid4)
                          : [...items, uuid4],
                      );
                    }}
                    onInstallClick={() =>
                      callback2([item.uuid], {
                        openSettings: true,
                      })
                    }
                    key={item.uuid}
                  />
                );
              })}
              {onAddNew && !multiSelectMode ? (
                <PluginsView
                  data-element-id="skills-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked || isDisabled}
                >
                  <Trans id="C_t3EV" />
                </PluginsView>
              ) : null}
            </ResponsiveGrid>
          </ContainerBox>
        </Stack>
      )}
    </Stack>
  );
}
