import { Menu } from "@headlessui/react";
import { type ComponentProps, useMemo, useState } from "react";
import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";

import { type FieldProps, Field } from "../../shared/ui/Field.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

import { BlueCheckbox } from "./ui/BlueCheckbox.tsx";
import { TagsEmptyNote } from "./ui/TagsEmptyNote.tsx";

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
    <Menu as="div" className="relative inline-block text-start antialiased self-stretch">
      <TagFilterTrigger data-element-id="tag-filter-menu-button">
        <span className="flex items-center px-2 gap-1">
          <Trans id="Filter by tags" />
          {tagsForFilter.length > 0 && (
            <span className="font-semibold text-sm text-blue-600 dark:text-blue-500 rounded-full">
              ({tagsForFilter.length})
            </span>
          )}
        </span>
        <ChevronDownIcon className="w-5 h-5 shrink-0 ms-2" aria-hidden="true" />
      </TagFilterTrigger>
      <TagFilterMenuPanel
        data-element-id="tag-filter-menu"
        anchor="bottom end"
        className={joinClassNames("w-56 !overflow-hidden", panelClassName)}
      >
        <SearchTagsSection>
          <TagFilterSearchInput
            data-element-id="tag-filter-search-input"
            type="search"
            placeholder={i18n._("Search tags...")}
            value={tagSearchText}
            onChange={(event) => setTagSearchText(event.target.value)}
          />
          {items?.length > 0 ? (
            items.map((item) => (
              <div
                className="flex items-center relative cursor-default p-2 rounded-lg transition-all hover:bg-slate-100 dark:hover:bg-white/20"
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
                <span className="text-sm truncate">{item.name}</span>
              </div>
            ))
          ) : (
            <TagsEmptyNote>
              <Trans id="No tags found" />
            </TagsEmptyNote>
          )}
        </SearchTagsSection>
        {tagsForFilter.length > 0 && (tagSearchText.trim() === "" || items.length > 0) ? (
          <div className="px-2 py-1 border-t border-gray-200 dark:border-gray-700 w-full">
            <TagFilterClearButton
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
            >
              <Trans id="Clear all tags" />
            </TagFilterClearButton>
          </div>
        ) : null}
      </TagFilterMenuPanel>
    </Menu>
  );
}

function TagFilterTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="toolbar"
      className="flex items-center text-slate-600 dark:text-slate-400 bg-slate-100 dark:bg-white/10 rounded-xl gap-2 transition-all text-base p-2 truncate h-full"
      {...props}
    />
  );
}

function TagFilterMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      {...props}
      className={joinClassNames(
        "border border-slate-200 dark:border-slate-700 absolute start-0 flex flex-col bg-white dark:bg-[--main-dark-popup-color] rounded-xl mt-2 z-20 focus:outline-none shadow-lg",
        props.className,
      )}
    />
  );
}

function SearchTagsSection(props: ComponentProps<"div">) {
  return (
    <div
      className="space-y-1 w-full flex-1 p-2 overflow-y-auto custom-scrollbar h-fit max-h-[300px] overflow-x-hidden"
      {...props}
    />
  );
}

function TagFilterSearchInput(props: FieldProps) {
  return (
    <Field
      variant="soft10"
      layout="filled"
      className="text-base sm:text-sm rounded-lg w-full py-1.5 px-2"
      {...props}
    />
  );
}

function TagFilterClearButton(props: ButtonProps) {
  return (
    <Button
      className="w-full py-1.5 px-2 text-sm text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
      {...props}
    />
  );
}
