import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";
import {
  AddToStoreCardButton,
  StoreSectionHeader,
  ExpandingSearchInput,
} from "./PluginStoreElements.jsx";
import { skillCatalog } from "./pluginsHelpers.js";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";
import { SkillsStoreItem } from "./SkillsStoreItem.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "../../shared/ui/common/EmptyStateText.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { SmallLoadingSpinner } from "../../shared/ui/icons/SmallLoadingSpinner.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { SquareToolbarButton } from "../../shared/ui/buttons/SquareToolbarButton.jsx";
import { StoreHeaderRow } from "../../shared/ui/layout/StoreHeaderRow.jsx";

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
  const { _: translate } = useLingui();
  const [plugin, setPlugin] = useState(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState([]);
  const [inputText, setInputText] = useState("");
  const searchQuery2 = searchQuery ?? inputText;
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [installingIDs, setInstallingIDs] = useState(() => new Set());
  const ref = useRef(true);
  useEffect(() => {
    ref.current = true;
    return () => {
      ref.current = false;
    };
  }, []);
  const handleSelected = async (items, selectOptions) => {
    if (!items || items.length === 0) return false;
    setInstallingIDs((previousState) => {
      const previousStateSet = new Set(previousState);
      items.forEach((item) => previousStateSet.add(item));
      return previousStateSet;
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
        setInstallingIDs((previousState) => {
          const previousStateSet = new Set(previousState);
          items.forEach((item) => previousStateSet.delete(item));
          return previousStateSet;
        });
      }
    }
  };
  const isDisabled = installingIDs.size > 0;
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
    <SquareToolbarButton
      data-element-id="skills-store-select-multiple-button"
      type="button"
      onClick={() => setMultiSelectMode(true)}
      data-tooltip-id="global"
      data-tooltip-content={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
      aria-label={translate({
        id: "xwI_lX" /* Select multiple */,
      })}
    >
      <ChecklistIcon className="w-5 h-5" />
    </SquareToolbarButton>
  );
  const themedButtonNode = onAddSkill ? (
    <ThemedButton
      data-element-id="skills-store-add-button"
      onClick={() => onAddSkill()}
      fullWidth
      nowrap
      className="sm:w-fit max-w-sm"
    >
      <SmallPlusIcon />
      <span>
        <Trans id="GBQjiV" /* Add skill */ />
      </span>
    </ThemedButton>
  ) : null;
  return (
    <Column
      fullHeight={!(embedded && !plugin)}
      minHeightZero={!(embedded && !plugin)}
    >
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || plugin ? null : <Trans id="PCSkw2" /* Skills */ />}
        leading={plugin ? null : headerLeading}
      >
        {plugin ? null : (
          <>
            <ExpandingSearchInput
              data-element-id="skills-store-search-input"
              type="search"
              placeholder={translate({
                id: "A1taO8" /* Search */,
              })}
              value={searchQuery2}
              onChange={(event) => setInputText(event.target.value)}
              containerClassName={joinClassNames(
                "flex-1 min-w-0 md:flex-initial",
                hideTitle ? "md:w-1/2" : "md:w-full",
              )}
            />
            {buttonNode}
            {themedButtonNode}
          </>
        )}
      </StoreSectionHeader>
      {plugin ? (
        <Column grow minHeightZero>
          <StoreHeaderRow pt={headerLeading ? "4" : undefined}>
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
              disabled={installingIDs.has(plugin.uuid)}
            >
              {installingIDs.has(plugin.uuid) ? (
                <SmallLoadingSpinner />
              ) : (
                <SmallPlusIcon />
              )}
              <Trans id="TKQ7K-" /* Install */ />
            </ThemedButton>
          </StoreHeaderRow>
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
                    setSelectedUUIDs(visibleSkills.map((skill) => skill.uuid));
                  }
                }}
                label={translate({
                  id: "wgNoIs" /* Select all */,
                })}
                disabled={isDisabled}
              />
              <CenteredRow gap="2" nowrap>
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
                return (
                  <SkillsStoreItem
                    plugin={plugin}
                    installed={installedUUIDs.includes(plugin.uuid)}
                    installing={installingIDs.has(plugin.uuid)}
                    multiSelectMode={multiSelectMode}
                    checked={selectedUUIDs.includes(plugin.uuid)}
                    onCardClick={() => {
                      const matchingAllPlugin = allPlugins?.find(
                        (allPlugin) =>
                          allPlugin.sourceUUID === plugin.uuid ||
                          allPlugin.uuid === plugin.uuid,
                      );
                      if (matchingAllPlugin)
                        onSelectSingleUUID(matchingAllPlugin.uuid);
                      else {
                        setPlugin(plugin);
                        onDetailChange?.(true);
                      }
                    }}
                    onCheckboxChange={() => {
                      const uuid = plugin.uuid;
                      setSelectedUUIDs((previousSelectedUUIDs) =>
                        previousSelectedUUIDs.includes(uuid)
                          ? previousSelectedUUIDs.filter(
                              (selectedUUID) => selectedUUID !== uuid,
                            )
                          : [...previousSelectedUUIDs, uuid],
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
                <AddToStoreCardButton
                  data-element-id="skills-store-add-card-button"
                  onClick={onAddNew}
                  disabled={locked || isDisabled}
                >
                  <Trans id="C_t3EV" /* Add new skill */ />
                </AddToStoreCardButton>
              ) : null}
            </ResponsiveGrid>
          </ContainerBox>
        </Column>
      )}
    </Column>
  );
}
