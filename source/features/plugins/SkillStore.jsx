import { SkillStoreResults } from "./SkillStoreResults.jsx";
import { SkillStoreBulkActions } from "./SkillStoreBulkActions.jsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.jsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StoreSectionHeader } from "./PluginStoreElements.jsx";
import { skillCatalog } from "./pluginsHelpers.js";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.jsx";
import { PluginIcon } from "./PluginIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { LinkButton } from "../../shared/ui/LinkButton.jsx";

import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { EmptyStateText } from "./ui/EmptyStateText.jsx";

import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.jsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.jsx";
import { StoreHeaderRow } from "./ui/StoreHeaderRow.jsx";

export function SkillStore({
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
  const [openedSkill, setOpenedSkill] = useState(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState([]);
  const [inputText, setInputText] = useState("");
  const activeQuery = searchQuery ?? inputText;
  const [multiSelectMode, setMultiSelectMode] = useState(false);
  const [installingIDs, setInstallingIDs] = useState(() => new Set());
  const isMountedRef = useRef(true);
  useEffect(() => {
    isMountedRef.current = true;
    return () => {
      isMountedRef.current = false;
    };
  }, []);
  const installSkills = async (items, selectOptions) => {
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
      if (isMountedRef.current) {
        setInstallingIDs((previousState) => {
          const previousStateSet = new Set(previousState);
          items.forEach((item) => previousStateSet.delete(item));
          return previousStateSet;
        });
      }
    }
  };
  const isDisabled = installingIDs.size > 0;
  const availableSkills = skillCatalog.filter((item) => !installedUUIDs.includes(item.uuid));
  const visibleSkills = useMemo(() => {
    const listedSkills = multiSelectMode ? availableSkills : skillCatalog;
    if (activeQuery === "") return listedSkills;
    const lowerCased = activeQuery.toLowerCase();
    return listedSkills.filter(
      (item) =>
        (item.title || "").toLowerCase().includes(lowerCased) ||
        (item.skill?.description || "").toLowerCase().includes(lowerCased),
    );
  }, [activeQuery, multiSelectMode, availableSkills]);
  const selectMultipleButton = (
    <SelectMultipleButton
      elementId="skills-store-select-multiple-button"
      onClick={() => setMultiSelectMode(true)}
    />
  );
  const addSkillButton = onAddSkill ? (
    <ThemedButton
      icon={<SmallPlusIcon />}
      data-element-id="skills-store-add-button"
      onClick={() => onAddSkill()}
      fullWidth
      nowrap
      className="sm:w-fit max-w-sm"
    >
      <Trans id="GBQjiV" /* Add skill */ />
    </ThemedButton>
  ) : null;
  return (
    <Column fullHeight={!(embedded && !openedSkill)} minHeightZero={!(embedded && !openedSkill)}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || openedSkill ? null : <Trans id="PCSkw2" /* Skills */ />}
        leading={openedSkill ? null : headerLeading}
      >
        {openedSkill ? null : (
          <>
            <StoreSearchInput
              elementId="skills-store-search-input"
              searchText={activeQuery}
              onSearchTextChange={setInputText}
              hideTitle={hideTitle}
            />
            {selectMultipleButton}
            {addSkillButton}
          </>
        )}
      </StoreSectionHeader>
      {openedSkill ? (
        <Column grow minHeightZero>
          <StoreHeaderRow pt={headerLeading ? "4" : undefined}>
            <Row gap="2" textSize="base">
              <LinkButton
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setOpenedSkill(null);
                  onDetailChange?.(false);
                }}
                variant="linkMuted"
              >
                <Trans id="PCSkw2" /* Skills */ />
              </LinkButton>
              <Text tone="body">/</Text>
              <Row justify="start" gap="2">
                <PluginIcon plugin={openedSkill} size="small" />
                <Paragraph tone="strong" weight="semibold">
                  {openedSkill.title}
                </Paragraph>
              </Row>
            </Row>
            <ThemedButton
              data-element-id="skills-store-detail-install-button"
              onClick={async () => {
                await installSkills([openedSkill.uuid], {
                  openSettings: true,
                });
              }}
              type="button"
              theme="slate"
              disabled={installingIDs.has(openedSkill.uuid)}
            >
              {installingIDs.has(openedSkill.uuid) ? <SmallLoadingSpinner /> : <SmallPlusIcon />}
              <Trans id="TKQ7K-" /* Install */ />
            </ThemedButton>
          </StoreHeaderRow>
          <SkillResourcesTree openedSkill={openedSkill} />
        </Column>
      ) : (
        <Column grow overflow="yAuto" minHeightZero scrollbar gap="4">
          {multiSelectMode ? (
            <SkillStoreBulkActions
              selectedUUIDs={selectedUUIDs}
              visibleSkills={visibleSkills}
              setSelectedUUIDs={setSelectedUUIDs}
              isDisabled={isDisabled}
              installSkills={installSkills}
              isMountedRef={isMountedRef}
              setMultiSelectMode={setMultiSelectMode}
            />
          ) : null}
          <ContainerBox overflow="auto">
            {activeQuery && visibleSkills.length === 0 ? (
              <EmptyStateText>
                <Trans id="RLsYrv" /* No skills found for */ />"{activeQuery}"
              </EmptyStateText>
            ) : null}
            <SkillStoreResults
              visibleSkills={visibleSkills}
              installedUUIDs={installedUUIDs}
              installingIDs={installingIDs}
              multiSelectMode={multiSelectMode}
              selectedUUIDs={selectedUUIDs}
              allPlugins={allPlugins}
              onSelectSingleUUID={onSelectSingleUUID}
              setOpenedSkill={setOpenedSkill}
              onDetailChange={onDetailChange}
              setSelectedUUIDs={setSelectedUUIDs}
              installSkills={installSkills}
              onAddNew={onAddNew}
              locked={locked}
              isDisabled={isDisabled}
            />
          </ContainerBox>
        </Column>
      )}
    </Column>
  );
}
