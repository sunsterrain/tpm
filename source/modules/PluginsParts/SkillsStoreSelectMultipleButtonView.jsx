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
import { SquareIconButton } from "../components/common/SquareIconButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { SubtleTextButton } from "../components/common/SubtleTextButton.jsx";
import { Text } from "../components/ui/Text.jsx";
import { SemiboldSlateParagraph } from "../components/common/SemiboldSlateParagraph.jsx";
import { EmptyStateText } from "../components/common/EmptyStateText.jsx";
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
      if (!items || 0 === items.length) return false;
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
      if ("" === value) return items;
      let lowerCased = value.toLowerCase();
      return items.filter(
        (item) =>
          (item.title || "").toLowerCase().includes(lowerCased) ||
          (item.skill?.description || "").toLowerCase().includes(lowerCased),
      );
    }, [value, multiSelectMode, filtered]),
    value3 = (
      <SquareIconButton
        data-element-id="skills-store-select-multiple-button"
        type="button"
        onClick={() => setMultiSelectMode(true)}
        data-tooltip-id="global"
        data-tooltip-content={_10({
          id: "xwI_lX",
        })}
        aria-label={_10({
          id: "xwI_lX",
        })}
      >
        <ChecklistIcon className="w-5 h-5" />
      </SquareIconButton>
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
    <div
      className={JoinClassNames(
        "flex flex-col",
        embedded && !plugin ? "" : "h-full min-h-0",
      )}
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
          <div
            className={JoinClassNames(
              "shrink-0 pb-4 flex items-center justify-between gap-2 flex-wrap",
              headerLeading ? "pt-4" : "",
            )}
          >
            <Stack layout="row" align="center" gap="2" textSize="base">
              <SubtleTextButton
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setPlugin(null);
                  onDetailChange?.(false);
                }}
              >
                <Trans id="PCSkw2" />
              </SubtleTextButton>
              <Text tone="body">/</Text>
              <Stack layout="row" align="center" justify="start" gap="2">
                <PluginIcon plugin={plugin} size="small" />
                <SemiboldSlateParagraph>{plugin.title}</SemiboldSlateParagraph>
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
          </div>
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
                  disabled={0 === _.length || isDisabled}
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
          <Stack overflow="auto" container>
            {value && 0 === items2.length ? (
              <EmptyStateText>
                <Trans id="RLsYrv" />"{value}"
              </EmptyStateText>
            ) : null}
            <Stack
              layout="grid"
              columns="1"
              gap="4"
              columnsAt750="2"
              columnsAt1000="3"
              columnsAt1500="4"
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
            </Stack>
          </Stack>
        </Stack>
      )}
    </div>
  );
}
