import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../Settings.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        <Text as="span" layout="row" gap="1" className="px-2">
          <Trans id="oaz59c" />
          {tagsForFilter.length > 0 && (
            <Text
              as="span"
              scale="sm"
              weight="semibold"
              rounded="full"
              className="text-blue-600 dark:text-blue-500"
            >
              ({tagsForFilter.length})
            </Text>
          )}
        </Text>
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
          <input
            data-element-id="tag-filter-search-input"
            type="search"
            className="placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 border-none bg-slate-100 dark:bg-white/10 w-full px-2 py-1.5 text-base sm:text-sm rounded-lg text-slate-900 dark:text-white"
            placeholder={i18n._({
              id: "PTtf3y",
            })}
            value={value2}
            onChange={(event) => setValue2(event.target.value)}
          />
          {items?.length > 0 ? (
            items.map((item) => (
              <div
                data-element-id="tag-filter-tag-menu-item"
                data-element-key={item.id}
                className="relative cursor-default flex items-center p-2 rounded-lg transition-all hover:bg-slate-100 dark:hover:bg-white/20"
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
                <input
                  data-element-id="tag-filter-tag-checkbox"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 me-2"
                  checked={value.has(item.id)}
                  readOnly={true}
                />
                <Text as="span" scale="sm" truncate>
                  {item.name}
                </Text>
              </div>
            ))
          ) : (
            <Text
              as="p"
              tone="grayMuted"
              scale="sm"
              layout="center"
              className="py-2"
            >
              <Trans id="WRRjA9" />
            </Text>
          )}
        </div>
        {tagsForFilter.length > 0 &&
        ("" === value2.trim() || items.length > 0) ? (
          <div className="px-2 py-1 border-t border-gray-200 dark:border-gray-700 w-full">
            <Button
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
              rounded="lg"
              fullWidth
              transition="colors"
              scale="sm"
              padding="chip"
              className="py-1.5 text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20"
            >
              <Trans id="Sje86b" />
            </Button>
          </div>
        ) : null}
      </MenuItems>
    </Menu>
  );
}
