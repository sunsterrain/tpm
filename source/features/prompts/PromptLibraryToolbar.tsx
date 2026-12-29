import { Menu } from "@headlessui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, ReactNode } from "react";
import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";

import { TagIcon } from "../../shared/icons/TagIcon.tsx";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { LayoutSwitchButton } from "../../shared/ui/buttons/LayoutSwitchButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { LibrarySortSelect } from "../../shared/ui/fields/LibrarySortSelect.tsx";

import { Trans } from "@lingui/react";
import { BlueCheckbox } from "./ui/BlueCheckbox.tsx";
import { TagsEmptyNote } from "./ui/TagsEmptyNote.tsx";
import { ListLayoutIcon } from "../../shared/icons/ListLayoutIcon.tsx";
import { GridIcon } from "../../shared/icons/GridIcon.tsx";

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
    <div className="space-y-4 sm:space-y-6">
      <div className="flex items-center sm:justify-normal justify-end gap-2 sm:gap-4 w-full">
        <div className="sm:block hidden w-full">{searchInput}</div>
        <div
          className={`items-center justify-end gap-2 sm:gap-4 sm:justify-normal ${searchText ? "hidden sm:flex" : ""} ${searchText ? "" : "flex"}`}
        >
          <Menu as="div" className="relative inline-block text-start self-stretch">
            <PromptLibraryTagFilterButton data-element-id="prompt-library-tag-filter-button">
              <TagIcon className="dark:text-gray-400 text-gray-600 h-4 w-4 shrink-0" />
              <span className="sm:hidden block">
                <Trans id="Tags" />
              </span>
              <span className="hidden sm:block">
                <Trans id="Filter by Tags" />
              </span>
              <ChevronDownIcon
                className="ms-2 -me-1 h-3 w-3 sm:h-4 sm:w-4 shrink-0 dark:text-gray-400 text-gray-700"
                aria-hidden="true"
              />
            </PromptLibraryTagFilterButton>
            <PromptLibraryTagFilterMenu
              data-element-id="prompt-library-tag-filter-menu"
              className="w-56"
            >
              <div className="p-1">
                {tagSuggestions?.length > 0 ? (
                  tagSuggestions.map((tagSuggestion) => (
                    <div
                      className="flex items-center px-3 py-2 text-sm dark:hover:bg-white/20 hover:bg-gray-100 rounded-md transition-all"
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
                    </div>
                  ))
                ) : (
                  <TagsEmptyNote>
                    <Trans id="No tags" />
                  </TagsEmptyNote>
                )}
              </div>
            </PromptLibraryTagFilterMenu>
          </Menu>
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
              <LayoutSwitchButton
                className="rounded-md px-2 py-2 border border-transparent"
                data-element-id="prompt-library-layout-button"
                data-element-key={item.id}
                onClick={() => setPromptListLayout(item.id)}
                selected={promptListLayout === item.id}
                key={item.id}
              >
                <item.icon className="h-4 w-4 shrink-0" />
              </LayoutSwitchButton>
            ))}
          </PromptViewSwitch>
        </div>
      </div>
      {selectedTags?.length > 0 ? (
        <div className="flex items-center gap-2">
          {selectedTags.map((selectedTag) => (
            <ActivePromptTag key={selectedTag.id}>
              <span>{selectedTag.name}</span>
              <Button
                className="hover:text-black dark:hover:text-white transition-colors relative z-10"
                data-element-id="prompt-library-tag-filter-remove-button"
                data-element-key={selectedTag.id}
                onClick={() => {
                  setSelectedTags((previousTags) =>
                    previousTags.filter((tag) => tag.id !== selectedTag.id),
                  );
                }}
              >
                ✕
              </Button>
            </ActivePromptTag>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function PromptLibraryTagFilterButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      className="flex items-center px-3 py-2 rounded-lg gap-1.5 text-sm truncate border border-gray-300 h-full dark:border-gray-700 dark:bg-zinc-800"
      {...props}
    />
  );
}

function PromptLibraryTagFilterMenu(props: MenuPanelProps) {
  return (
    <MenuPanel
      {...props}
      className={joinClassNames(
        "absolute start-0 rounded-md mt-2 z-20 origin-top-left overflow-auto focus:outline-none shadow-lg max-h-[300px] bg-white dark:bg-zinc-800 dark:ring-gray-700 ring-1 ring-gray-200",
        props.className,
      )}
    />
  );
}

function PromptViewSwitch(props: ComponentProps<"div">) {
  return (
    <div
      className="hover:bg-gray-100 dark:hover:bg-zinc-700 hidden sm:flex rounded-md w-fit group text-gray-500 transition-colors sm:justify-center"
      {...props}
    />
  );
}

function ActivePromptTag(props: ComponentProps<"div">) {
  return (
    <div
      className="text-gray-700 dark:text-gray-300 inline-flex items-center rounded-md text-xs font-medium gap-x-1.5 px-2 py-1 cursor-default transition-all ring-1 ring-inset ring-gray-200 focus-visible:outline-gray-600 dark:ring-gray-600"
      {...props}
    />
  );
}
