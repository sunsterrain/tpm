import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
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
import { useEffect, useMemo, useRef, useState } from "react";
import { SkillsStoreItem } from "./SkillsStoreItem.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { EmptyStateText } from "../components/common/EmptyStateText.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function SkillsStoreSelectMultipleButton({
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
  let uuid;
  let uuid2;
  const { _: translate } = useLingui();
  const [plugin, setPlugin] = useState(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState([]);
  const [text, setText] = useState("");
  const searchQuery2 = searchQuery ?? text;
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [state, setState] = useState(() => new Set());
  const ref = useRef(true);
  useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  const handleSelected = async (items, selectOptions) => {
    if (!items || items.length === 0) return false;
    setState((previousState) => {
      const set = new Set(previousState);
      items.forEach((item) => set.add(item));
      return set;
    });
    try {
      await onSelected(items, {
        ...selectOptions,
        onSignInRequired: onLoginCloudSync,
        throwOnError: true,
      });
      return true;
    } catch {
      return false;
    } finally {
      if (ref.current) {
        setState((previousState) => {
          const set = new Set(previousState);
          items.forEach((item) => set.delete(item));
          return set;
        });
      }
    }
  };
  const isDisabled = state.size > 0;
  const filtered = skillCatalog.filter(
    (item) => !installedUUIDs.includes(item.uuid),
  );
  const visibleSkills = useMemo(() => {
    const items = multiSelectMode ? filtered : skillCatalog;
    if (searchQuery2 === "") return items;
    const lowerCased = searchQuery2.toLowerCase();
    return items.filter(
      (item) =>
        (item.title || "").toLowerCase().includes(lowerCased) ||
        (item.skill?.description || "").toLowerCase().includes(lowerCased),
    );
  }, [searchQuery2, multiSelectMode, filtered]);
  const buttonNode = (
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
      data-tooltip-content={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </Button>
  );
  const themedButtonNode = onAddSkill ? (
    <ThemedButton
      data-element-id="skills-store-add-button"
      onClick={() => onAddSkill()}
      className="sm:w-fit w-full max-w-sm whitespace-nowrap"
    >
      <PlusIcon className="w-4 h-4 shrink-0" />
      <span>
        <Trans id="GBQjiV" /* Add skill */ />
      </span>
    </ThemedButton>
  ) : null;
  return (
    <Column
      className={joinClassNames(embedded && !plugin ? "" : "h-full min-h-0")}
    >
      <LeadingHiddenView
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="PCSkw2" /* Skills */ />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <>
            <SearchExpandButtonView
              data-element-id="skills-store-search-input"
              type="search"
              placeholder={translate({
                id: "A1taO8" /* Search */,
              })}
              value={searchQuery2}
              onChange={(event) => setText(event.target.value)}
              containerClassName={joinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {buttonNode}
            {themedButtonNode}
          </>
        )}
      </LeadingHiddenView>
      {plugin ? (
        <Column grow minHeightZero>
          <WrappingRow
            align="center"
            justify="between"
            gap="2"
            noShrink
            pb="4"
            className={joinClassNames(headerLeading ? "pt-4" : "")}
          >
            <Row gap="2" textSize="base">
              <LinkButton
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setPlugin(null);
                  onDetailChange?.(false);
                }}
                variant="linkMuted"
              >
                <Trans id="PCSkw2" /* Skills */ />
              </LinkButton>
              <Text tone="body">/</Text>
              <Row justify="start" gap="2">
                <PluginIcon plugin={plugin} size="small" />
                <Paragraph tone="strong" weight="semibold">
                  {plugin.title}
                </Paragraph>
              </Row>
            </Row>
            <ThemedButton
              data-element-id="skills-store-detail-install-button"
              onClick={async () => {
                await handleSelected([plugin.uuid], {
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
              <Trans id="TKQ7K-" /* Install */ />
            </ThemedButton>
          </WrappingRow>
          <SkillResourcesTree plugin={plugin} />
        </Column>
      ) : (
        <Column grow overflow="yAuto" minHeightZero scrollbar gap="4">
          {multiSelectMode ? (
            <Row gap="8">
              <LabeledCheckbox
                data-element-id="skills-store-select-all-checkbox"
                checked={selectedUUIDs.length === visibleSkills.length}
                onChange={() => {
                  if (selectedUUIDs.length === visibleSkills.length) {
                    setSelectedUUIDs([]);
                  } else {
                    setSelectedUUIDs(visibleSkills.map((item) => item.uuid));
                  }
                }}
                label={translate({
                  id: "wgNoIs" /* Select all */,
                })}
                disabled={isDisabled}
              />
              <CenteredRow gap="2" className="whitespace-nowrap">
                <ThemedButton
                  data-element-id="skills-store-install-selected-button"
                  onClick={async () => {
                    if ((await handleSelected(selectedUUIDs)) && ref.current) {
                      setSelectedUUIDs([]);
                      setMultiSelectMode(false);
                    }
                  }}
                  type="button"
                  disabled={selectedUUIDs.length === 0 || isDisabled}
                  theme="green"
                >
                  {isDisabled ? (
                    <LoadingSpinner className="text-white" />
                  ) : null}
                  <span>
                    {isDisabled ? null : (
                      <>
                        <Trans id="TKQ7K-" /* Install */ />
                        {" ("}
                        {selectedUUIDs.length})
                      </>
                    )}
                  </span>
                </ThemedButton>
                <ThemedButton
                  data-element-id="skills-store-cancel-select-button"
                  onClick={() => {
                    setSelectedUUIDs([]);
                    setMultiSelectMode(false);
                  }}
                  type="button"
                  theme="white"
                  disabled={isDisabled}
                >
                  <span>
                    <Trans id="dEgA5A" /* Cancel */ />
                  </span>
                </ThemedButton>
              </CenteredRow>
            </Row>
          ) : null}
          <ContainerBox overflow="auto">
            {searchQuery2 && visibleSkills.length === 0 ? (
              <EmptyStateText>
                <Trans id="RLsYrv" /* No skills found for */ />"{searchQuery2}"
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
              {visibleSkills.map((plugin) => {
                let uuid;
                return (
                  <SkillsStoreItem
                    plugin={plugin}
                    installed={installedUUIDs.includes(plugin.uuid)}
                    installing={((uuid = plugin.uuid), state.has(uuid))}
                    multiSelectMode={multiSelectMode}
                    checked={selectedUUIDs.includes(plugin.uuid)}
                    onCardClick={() => {
                      const plugin2 = allPlugins?.find(
                        (allPlugin) =>
                          allPlugin.sourceUUID === plugin.uuid ||
                          allPlugin.uuid === plugin.uuid,
                      );
                      if (plugin2) onSelectSingleUUID(plugin2.uuid);
                      else {
                        setPlugin(plugin);
                        onDetailChange?.(true);
                      }
                    }}
                    onCheckboxChange={() => {
                      const uuid = plugin.uuid;
                      setSelectedUUIDs((items) =>
                        items.includes(uuid)
                          ? items.filter(
                              (selectedUUID) => selectedUUID !== uuid,
                            )
                          : [...items, uuid],
                      );
                    }}
                    onInstallClick={() =>
                      handleSelected([plugin.uuid], {
                        openSettings: true,
                      })
                    }
                    key={plugin.uuid}
                  />
                );
              })}
              {onAddNew && !multiSelectMode ? (
                <PluginsView
                  data-element-id="skills-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked || isDisabled}
                >
                  <Trans id="C_t3EV" /* Add new skill */ />
                </PluginsView>
              ) : null}
            </ResponsiveGrid>
          </ContainerBox>
        </Column>
      )}
    </Column>
  );
}
