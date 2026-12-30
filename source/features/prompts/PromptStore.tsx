import { InstallSelectionBar } from "../../shared/ui/InstallSelectionBar.tsx";
import { type FieldProps, Field } from "../../shared/ui/Field.tsx";

import { PromptStoreResults } from "./PromptStoreResults.tsx";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.tsx";

import { getLocalePromptStore } from "./promptsPageHelpers.ts";

import { filterAgentsBySearch } from "../agents/BuiltInAgentRegistry.ts";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { TagFilterMenuButton } from "./TagFilterMenuButton.tsx";

import { SearchBarFrame } from "../../shared/ui/layout/SearchBarFrame.tsx";
import { SearchFieldIcon } from "../../shared/ui/icons/SearchFieldIcon.tsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.tsx";

export function PromptStore({ onSelected }: { onSelected: (event: string[]) => void }) {
  const { i18n } = useLingui();
  const localePromptStore = useMemo(() => getLocalePromptStore(i18n.locale), [i18n.locale]);
  const [searchText, setSearchText] = useState("");
  const debouncedValue = useDebouncedValue(searchText, 300);
  const [tagsForFilter, setTagsForFilter] = useState<any>([]);
  const allTags = useMemo(() => {
    const tagsByID = new Map();
    localePromptStore.forEach((item: any) => {
      const tag = item.tag;
      if (tag) {
        tagsByID.set(tag, {
          id: tag,
          name: tag,
        });
      }
    });
    return Array.from(tagsByID.values()).sort((left, right) => left.name.localeCompare(right.name));
  }, [localePromptStore]);
  const visiblePrompts = useMemo(() => {
    let matchingPrompts = filterAgentsBySearch(localePromptStore, debouncedValue);
    if (tagsForFilter.length > 0) {
      matchingPrompts = matchingPrompts.filter((item) =>
        tagsForFilter.some((tag: any) => tag.id === item.tag),
      );
    }
    return matchingPrompts;
  }, [debouncedValue, localePromptStore, tagsForFilter]);
  const [selectedPromptIDs, setSelectedPromptIDs] = useState<string[]>([]);
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  return (
    <div className="space-y-6 min-h-[450px]">
      {isSelectingMultiple ? (
        <InstallSelectionBar
          elementIds={{
            selectAll: "prompt-store-select-all-checkbox",
            clear: "prompt-store-clear-selection-button",
            install: "prompt-store-add-selected-button",
            reset: "prompt-store-cancel-selection-button",
          }}
          itemIDs={visiblePrompts.map((prompt) => prompt.id)}
          selectedIDs={selectedPromptIDs}
          onSelectionChange={setSelectedPromptIDs}
          installLabel={
            <>
              <Trans id="Install selected " />
              {" ("}
              {selectedPromptIDs.length})
            </>
          }
          onInstall={onSelected}
          onClose={() => setIsSelectingMultiple(false)}
        />
      ) : (
        <div className="flex flex-col gap-3 sm:gap-2 sm:flex-row sm:items-center sm:justify-between">
          <StoreFilterLink
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setIsSelectingMultiple(true)}
            className="w-fit"
          >
            <ChecklistIcon className="w-4 h-4" />
            <Trans id="Select multiple prompts" />
          </StoreFilterLink>
          <div className="flex items-center justify-center w-full sm:w-fit gap-2">
            <SearchBarFrame className="w-full">
              <PromptStoreSearchInput
                data-element-id="prompt-store-search-input"
                type="search"
                placeholder={CoreI18n._("Search prompts...")}
                value={searchText}
                onChange={(event) => setSearchText(event.target.value)}
              />
              <SearchFieldIcon />
            </SearchBarFrame>
            <TagFilterMenuButton
              allTags={allTags}
              tagsForFilter={tagsForFilter}
              setTagsForFilter={setTagsForFilter}
              panelClassName="!w-64"
            />
          </div>
        </div>
      )}
      <PromptStoreResults
        searchText={searchText}
        visiblePrompts={visiblePrompts}
        isSelectingMultiple={isSelectingMultiple}
        selectedPromptIDs={selectedPromptIDs}
        setSelectedPromptIDs={setSelectedPromptIDs}
        onSelected={onSelected}
      />
    </div>
  );
}

function PromptStoreSearchInput(props: FieldProps) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      className="rounded-xl w-full text-base ps-10 pe-2 h-full grow"
      {...props}
    />
  );
}
