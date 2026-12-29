import { LibrarySortSelect } from "../../shared/ui/fields/LibrarySortSelect.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import {
  PromptFilterRow,
  PromptTagFilter,
  PromptTagDropdown,
  PromptLibraryTagFilterButton,
  TagFilterIcon,
  TagFilterChevron,
  PromptLibraryTagFilterMenu,
  PromptLibraryTagFilterMenuItem,
  PromptViewSwitch,
  PromptLibraryLayoutButton,
  ActivePromptTag,
  PromptLibraryTagFilterRemoveButton,
} from "./PromptLibraryElements.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { BlueCheckbox } from "./ui/BlueCheckbox.tsx";
import { TagsEmptyNote } from "./ui/TagsEmptyNote.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";
import { GridIcon } from "../../shared/icons/GridIcon.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import type { ReactNode } from "react";

interface PromptLibraryToolbarProps {
  searchInput: ReactNode;
  searchText: string;
  tagSuggestions: any[];
  setSelectedTags: (value: (previousTags: any[]) => any[]) => void;
  selectedTags: any[];
  promptLibrarySortBy: string | number | string[];
  setPromptLibrarySortBy: (nextStateOrUpdater: string) => void;
  setPromptListLayout: (nextStateOrUpdater: string) => void;
  promptListLayout: string;
}

export function PromptLibraryToolbar({
  searchInput,
  searchText,
  tagSuggestions,
  setSelectedTags,
  selectedTags,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
}: PromptLibraryToolbarProps) {
  return (
    <Stack space="4" spaceSm="6">
      <PromptFilterRow>
        <Stack displaySm="block" hidden fullWidth>
          {searchInput}
        </Stack>
        <PromptTagFilter
          from={searchText ? "smallFlex" : undefined}
          layout={searchText ? undefined : "row"}
        >
          <PromptTagDropdown>
            <PromptLibraryTagFilterButton data-element-id="prompt-library-tag-filter-button">
              <TagFilterIcon />
              <Text from="onlyPhone" block>
                <Trans id="OYHzN1" /* Tags */ />
              </Text>
              <Text hidden from="small">
                <Trans id="ym_yoX" /* Filter by Tags */ />
              </Text>
              <TagFilterChevron aria-hidden="true" />
            </PromptLibraryTagFilterButton>
            <PromptLibraryTagFilterMenu data-element-id="prompt-library-tag-filter-menu" width="56">
              <Stack padding="1">
                {tagSuggestions?.length > 0 ? (
                  tagSuggestions.map((tagSuggestion) => (
                    <PromptLibraryTagFilterMenuItem
                      data-element-id="prompt-library-tag-filter-menu-item"
                      data-element-key={tagSuggestion.id}
                      onClick={() => {
                        setSelectedTags((previousTags) =>
                          previousTags.some((tag) => tag.id === tagSuggestion.id)
                            ? previousTags.filter((tag) => tag.id !== tagSuggestion.id)
                            : [...previousTags, tagSuggestion],
                        );
                      }}
                      key={tagSuggestion.id}
                    >
                      <BlueCheckbox
                        data-element-id="prompt-library-tag-filter-checkbox"
                        data-element-key={tagSuggestion.id}
                        type="checkbox"
                        checked={selectedTags.some((tag) => tag.id === tagSuggestion.id)}
                      />
                      <span>{tagSuggestion.name}</span>
                    </PromptLibraryTagFilterMenuItem>
                  ))
                ) : (
                  <TagsEmptyNote>
                    <Trans id="JD9x0S" /* No tags */ />
                  </TagsEmptyNote>
                )}
              </Stack>
            </PromptLibraryTagFilterMenu>
          </PromptTagDropdown>
          <LibrarySortSelect
            appearance="toolbar"
            value={promptLibrarySortBy}
            onSortChange={setPromptLibrarySortBy}
          />
          <PromptViewSwitch>
            {[
              {
                id: "list",
                icon: ListLayoutIcon,
              },
              {
                id: "grid",
                icon: GridIcon,
              },
            ].map((item) => (
              <PromptLibraryLayoutButton
                data-element-id="prompt-library-layout-button"
                data-element-key={item.id}
                onClick={() => setPromptListLayout(item.id)}
                selected={promptListLayout === item.id}
                key={item.id}
              >
                <item.icon className="h-4 w-4 shrink-0" />
              </PromptLibraryLayoutButton>
            ))}
          </PromptViewSwitch>
        </PromptTagFilter>
      </PromptFilterRow>
      {selectedTags?.length > 0 ? (
        <Row gap="2">
          {selectedTags.map((selectedTag) => (
            <ActivePromptTag key={selectedTag.id}>
              <span>{selectedTag.name}</span>
              <PromptLibraryTagFilterRemoveButton
                data-element-id="prompt-library-tag-filter-remove-button"
                data-element-key={selectedTag.id}
                onClick={() => {
                  setSelectedTags((previousTags) =>
                    previousTags.filter((tag) => tag.id !== selectedTag.id),
                  );
                }}
              >
                ✕
              </PromptLibraryTagFilterRemoveButton>
            </ActivePromptTag>
          ))}
        </Row>
      ) : null}
    </Stack>
  );
}
