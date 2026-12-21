import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../Settings.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { TagFilterSearchInput } from "../components/forms/TagFilterSearchInput.jsx";
import { TagFilterTagMenuItem } from "../components/layout/TagFilterTagMenuItem.jsx";
import { TagFilterTagCheckbox } from "../components/forms/TagFilterTagCheckbox.jsx";
import { TagFilterClearButton } from "../components/buttons/TagFilterClearButton.jsx";
export function TagFilterMenuButtonView({
  allTags,
  tagsForFilter,
  setTagsForFilter,
  panelClassName,
}) {
  let value = React.useMemo(() => {
      let map = new Map();
      tagsForFilter.forEach((item) => map.set(item.id, true));
      return map;
    }, [tagsForFilter]),
    [value2, setValue2] = React.useState(""),
    items = React.useMemo(
      () =>
        value2.trim()
          ? allTags.filter((allTag) =>
              allTag.name.toLowerCase().includes(value2.toLowerCase()),
            )
          : allTags,
      [allTags, value2],
    );
  return (
    <Menu
      as="div"
      className="antialiased self-stretch relative inline-block text-start"
    >
      <MenuButton
        data-element-id="tag-filter-menu-button"
        className="transition-all dark:hover:bg-white/20 dark:active:bg-white/25 hover:bg-slate-900/20 active:bg-slate-900/25 bg-slate-100 dark:bg-white/10 text-slate-600 dark:text-slate-400 rounded-xl h-full flex items-center gap-2 truncate text-base p-2"
      >
        <span className="px-2 flex items-center gap-1">
          <Trans id="oaz59c" />
          {tagsForFilter.length > 0 && (
            <span className="font-semibold text-sm text-blue-600 dark:text-blue-500 rounded-full">
              ({tagsForFilter.length})
            </span>
          )}
        </span>
        <ChevronDownIcon className="ms-2 shrink-0 h-5 w-5" aria-hidden="true" />
      </MenuButton>
      <MenuItems
        data-element-id="tag-filter-menu"
        anchor="bottom end"
        className={joinClassNames(
          panelClassName,
          "flex flex-col absolute start-0 z-20 mt-2 w-56 rounded-xl bg-white dark:bg-[--main-dark-popup-color] dark:border-slate-700 shadow-lg border border-slate-200 focus:outline-none !overflow-hidden",
        )}
      >
        <div className="p-2 max-h-[300px] w-full flex-1 overflow-y-auto overflow-x-hidden custom-scrollbar h-fit space-y-1">
          <TagFilterSearchInput
            type="search"
            placeholder={i18n._({
              id: "PTtf3y",
            })}
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
          />
          {items?.length > 0 ? (
            items.map((item) => (
              <TagFilterTagMenuItem
                data-element-key={item.id}
                onClick={() => {
                  setTagsForFilter((previousTagsForFilter) =>
                    value.has(item.id)
                      ? previousTagsForFilter.filter(
                          (item2) => item2.id !== item.id,
                        )
                      : [...previousTagsForFilter, item],
                  );
                }}
                key={item.id}
              >
                <TagFilterTagCheckbox
                  type="checkbox"
                  checked={value.has(item.id)}
                  readOnly={true}
                />
                <span className="text-sm truncate">{item.name}</span>
              </TagFilterTagMenuItem>
            ))
          ) : (
            <p className="py-2 text-sm text-gray-500 dark:text-gray-400 text-center">
              <Trans id="WRRjA9" />
            </p>
          )}
        </div>
        {tagsForFilter.length > 0 &&
        ("" === value2.trim() || items.length > 0) ? (
          <div className="px-2 py-1 border-t border-gray-200 dark:border-gray-700 w-full">
            <TagFilterClearButton
              onClick={() => {
                setTagsForFilter([]);
              }}
            >
              <Trans id="Sje86b" />
            </TagFilterClearButton>
          </div>
        ) : null}
      </MenuItems>
    </Menu>
  );
}
