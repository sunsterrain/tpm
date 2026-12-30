import { StoreSelectionBar } from "./ui/StoreSelectionBar.tsx";
import type { Plugin } from "../../shared/types";
import { SkillStoreResults } from "./SkillStoreResults.tsx";
import { StoreSearchInput, SelectMultipleButton } from "./StoreToolbar.tsx";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { StoreSectionHeader } from "./PluginStoreElements.tsx";
import { skillCatalog } from "./pluginsHelpers.ts";
import { SkillResourcesTree } from "../agents/SkillResourcesTree.tsx";
import { PluginIcon } from "./PluginIcon.tsx";
import { Trans } from "@lingui/react";
import {
  useEffect,
  useMemo,
  useRef,
  useState,
  type Dispatch,
  type MouseEventHandler,
  type SetStateAction,
} from "react";

import { LinkButton } from "../../shared/ui/LinkButton.tsx";

import { EmptyStateText } from "./ui/EmptyStateText.tsx";

import { SmallLoadingSpinner } from "./ui/SmallLoadingSpinner.tsx";
import { SmallPlusIcon } from "../../shared/ui/icons/SmallPlusIcon.tsx";
import { StoreHeaderRow } from "./ui/StoreHeaderRow.tsx";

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
  const installSkills = async (items: string[], selectOptions?: { openSettings: boolean }) => {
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
  const stopSelecting = () => {
    setSelectedUUIDs([]);
    setMultiSelectMode(false);
  };
  return (
    <div className={`flex flex-col ${embedded && !openedSkill ? "" : "h-full min-h-0"}`}>
      <StoreSectionHeader
        hidden={embedded}
        title={hideTitle || openedSkill ? null : <Trans id="Skills" />}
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
            <SelectMultipleButton
              elementId="skills-store-select-multiple-button"
              onClick={() => setMultiSelectMode(true)}
            />
            {onAddSkill ? (
              <ThemedButton
                icon={<SmallPlusIcon />}
                data-element-id="skills-store-add-button"
                onClick={() => onAddSkill()}
                className="w-full whitespace-nowrap sm:w-fit max-w-sm"
              >
                <Trans id="Add skill" />
              </ThemedButton>
            ) : null}
          </>
        )}
      </StoreSectionHeader>
      {openedSkill ? (
        <div className="flex flex-col flex-1 min-h-0">
          <StoreHeaderRow className={headerLeading ? "pt-4" : ""}>
            <div className="flex items-center gap-2 text-base">
              <LinkButton
                data-element-id="skills-store-detail-breadcrumb-button"
                onClick={() => {
                  setOpenedSkill(null);
                  onDetailChange?.(false);
                }}
                variant="linkMuted"
              >
                <Trans id="Skills" />
              </LinkButton>
              <span className="text-slate-600 dark:text-slate-400">/</span>
              <div className="flex items-center justify-start gap-2">
                <PluginIcon plugin={openedSkill} size="small" />
                <p className="text-slate-900 dark:text-white font-semibold">{openedSkill.title}</p>
              </div>
            </div>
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
              <Trans id="Install" />
            </ThemedButton>
          </StoreHeaderRow>
          <SkillResourcesTree openedSkill={openedSkill} />
        </div>
      ) : (
        <div className="flex flex-col flex-1 overflow-y-auto min-h-0 custom-scrollbar gap-4">
          {multiSelectMode ? (
            <StoreSelectionBar
              elementIds={{
                selectAll: "skills-store-select-all-checkbox",
                install: "skills-store-install-selected-button",
                cancel: "skills-store-cancel-select-button",
              }}
              areAllSelected={selectedUUIDs.length === visibleSkills.length}
              onToggleAll={() =>
                setSelectedUUIDs(
                  selectedUUIDs.length === visibleSkills.length
                    ? []
                    : visibleSkills.map((skill) => skill.uuid),
                )
              }
              installLabel={
                <>
                  <Trans id="Install" />
                  {" ("}
                  {selectedUUIDs.length})
                </>
              }
              canInstall={selectedUUIDs.length > 0}
              onInstall={async () => {
                if ((await installSkills(selectedUUIDs)) && isMountedRef.current) {
                  stopSelecting();
                }
              }}
              onCancel={stopSelecting}
              isInstalling={isDisabled}
            />
          ) : null}
          <div className="@container overflow-auto">
            {activeQuery && visibleSkills.length === 0 ? (
              <EmptyStateText>
                <Trans id="No skills found for " />"{activeQuery}"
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
          </div>
        </div>
      )}
    </div>
  );
}
