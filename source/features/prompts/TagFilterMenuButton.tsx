import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { useMemo, useState } from "react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { BlueCheckbox } from "./ui/BlueCheckbox.tsx";
import { TagsEmptyNote } from "./ui/TagsEmptyNote.tsx";
import {
  ClearAllTagsSection,
  FilterByTagsDropdown,
  SearchTagsSection,
  SelectedTagCount,
  TagFilterClearButton,
  TagFilterMenuPanel,
  TagFilterSearchInput,
  TagFilterTagMenuItem,
  TagFilterTrigger,
} from "./TagFilterMenuButtonElements.tsx";

interface TagFilterMenuButtonProps {
  allTags: any[];
  tagsForFilter: any[];
  setTagsForFilter: any;
  panelClassName: string;
}

export function TagFilterMenuButton({
  allTags,
  tagsForFilter,
  setTagsForFilter,
  panelClassName,
}: TagFilterMenuButtonProps) {
  const selectedTagIDs = useMemo(() => {
    const knownTagIDs = new Map();
    tagsForFilter.forEach((item) => knownTagIDs.set(item.id, true));
    return knownTagIDs;
  }, [tagsForFilter]);
  const [tagSearchText, setTagSearchText] = useState("");
  const items = useMemo(
    () =>
      tagSearchText.trim()
        ? allTags.filter((tag) => tag.name.toLowerCase().includes(tagSearchText.toLowerCase()))
        : allTags,
    [allTags, tagSearchText],
  );
  return (
    <FilterByTagsDropdown>
      <TagFilterTrigger data-element-id="tag-filter-menu-button">
        <InlineRow px="2" gap="1">
          <Trans id="oaz59c" /* Filter by tags */ />
          {tagsForFilter.length > 0 && (
            <SelectedTagCount>({tagsForFilter.length})</SelectedTagCount>
          )}
        </InlineRow>
        <ChevronDownIcon size="5" noShrink ms="2" aria-hidden="true" />
      </TagFilterTrigger>
      <TagFilterMenuPanel
        data-element-id="tag-filter-menu"
        anchor="bottom end"
        width="56"
        className={joinClassNames("!overflow-hidden", panelClassName)}
      >
        <SearchTagsSection>
          <TagFilterSearchInput
            data-element-id="tag-filter-search-input"
            type="search"
            placeholder={i18n._({
              id: "PTtf3y" /* Search tags... */,
            })}
            value={tagSearchText}
            onChange={(event) => setTagSearchText(event.target.value)}
          />
          {items?.length > 0 ? (
            items.map((item) => (
              <TagFilterTagMenuItem
                data-element-id="tag-filter-tag-menu-item"
                data-element-key={item.id}
                onClick={() => {
                  setTagsForFilter((previousTagsForFilter: any) =>
                    selectedTagIDs.has(item.id)
                      ? previousTagsForFilter.filter((tag: any) => tag.id !== item.id)
                      : [...previousTagsForFilter, item],
                  );
                }}
                key={item.id}
              >
                <BlueCheckbox
                  data-element-id="tag-filter-tag-checkbox"
                  type="checkbox"
                  checked={selectedTagIDs.has(item.id)}
                  readOnly={true}
                />
                <Text scale="sm" truncate>
                  {item.name}
                </Text>
              </TagFilterTagMenuItem>
            ))
          ) : (
            <TagsEmptyNote>
              <Trans id="WRRjA9" /* No tags found */ />
            </TagsEmptyNote>
          )}
        </SearchTagsSection>
        {tagsForFilter.length > 0 && (tagSearchText.trim() === "" || items.length > 0) ? (
          <ClearAllTagsSection>
            <TagFilterClearButton
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
            >
              <Trans id="Sje86b" /* Clear all tags */ />
            </TagFilterClearButton>
          </ClearAllTagsSection>
        ) : null}
      </TagFilterMenuPanel>
    </FilterByTagsDropdown>
  );
}
