import type { Plugin } from "../../shared/types"; import { SkillStoreResults } from "./SkillStoreResults.tsx";
import { SkillStoreBulkActions } from "./SkillStoreBulkActions.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StoreSectionHeader } from "./PluginStoreElements.tsx";
import { skillCatalog } from "./pluginsHelpers.ts";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useMemo, useRef, useState } from "react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { EmptyStateText } from "./ui/EmptyStateText.tsx";

import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { StoreHeaderRow } from "./ui/StoreHeaderRow.tsx";
import type { Dispatch, MouseEventHandler, SetStateAction } from "react";

interface SkillStoreProps {
  onSelected: (
    pluginUUIDs: string[],
    value: { onSignInRequired: () => void; throwOnError: boolean; openSettings?: boolean },
  ) => void;
  installedUUIDs: string[];
  onSelectSingleUUID: Dispatch<SetStateAction<string | null>>;
  allPlugins: Plugin[];
  onAddSkill: () => void;
  onLoginCloudSync: () => void;
  hideTitle?: boolean;
  headerLeading?: boolean;
  embedded?: boolean;
  searchQuery?: string;
  onDetailChange?: (value: boolean) => void;
  onAddNew?: MouseEventHandler<HTMLButtonElement>;
  locked?: boolean;
}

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
}: SkillStoreProps) {
  const { _: translate } = useLingui();
  const [openedSkill, setOpenedSkill] = useState<any>(null);
  const [selectedUUIDs, setSelectedUUIDs] = useState<string[]>([]);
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
  const installSkills = async (
    items: string[],
    selectOptions: { openSettings: boolean } | undefined,
  ) => {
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
              onAddNew={onAddNew!}
              locked={locked}
              isDisabled={isDisabled}
            />
          </ContainerBox>
        </Column>
      )}
    </Column>
  );
}
