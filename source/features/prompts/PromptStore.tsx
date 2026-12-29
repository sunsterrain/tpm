import { Box } from "../../shared/ui/Box.tsx";
import { PromptStoreBulkActions } from "./PromptStoreBulkActions.tsx";
import { PromptStoreResults } from "./PromptStoreResults.tsx";
import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.tsx";

import { getLocalePromptStore } from "./promptsPageHelpers.ts";

import { filterAgentsBySearch } from "../agents/BuiltInAgentRegistry.ts";
import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useMemo, useState } from "react";
import { TagFilterMenuButton } from "./TagFilterMenuButton.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { SearchBarFrame } from "../../shared/ui/layout/SearchBarFrame.tsx";
import { SearchFieldIcon } from "../../shared/ui/icons/SearchFieldIcon.tsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.tsx";
import { PromptStoreSearchInput } from "./PromptStoreElements.tsx";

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
    <Box space="6" minHeight="450px">
      {isSelectingMultiple ? (
        <PromptStoreBulkActions
          selectedPromptIDs={selectedPromptIDs}
          visiblePrompts={visiblePrompts}
          setSelectedPromptIDs={setSelectedPromptIDs}
          onSelected={onSelected}
          setIsSelectingMultiple={setIsSelectingMultiple}
        />
      ) : (
        <Stack layout="column" gap="3" gapSm="2" responsiveRow alignSm="center" justifySm="between">
          <StoreFilterLink
            data-element-id="prompt-store-select-multiple-button"
            onClick={() => setIsSelectingMultiple(true)}
            w="fit"
          >
            <ChecklistIcon size="4" />
            <Trans id="MZXtNc" /* Select multiple prompts */ />
          </StoreFilterLink>
          <CenteredRow fullWidth wSm="fit" gap="2">
            <SearchBarFrame fullWidth>
              <PromptStoreSearchInput
                data-element-id="prompt-store-search-input"
                type="search"
                placeholder={CoreI18n._({
                  id: "z-mgCt" /* Search prompts... */,
                })}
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
          </CenteredRow>
        </Stack>
      )}
      <PromptStoreResults
        searchText={searchText}
        visiblePrompts={visiblePrompts}
        isSelectingMultiple={isSelectingMultiple}
        selectedPromptIDs={selectedPromptIDs}
        setSelectedPromptIDs={setSelectedPromptIDs}
        onSelected={onSelected}
      />
    </Box>
  );
}
