import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as React from "react";
import "../Settings.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
export function TagFilterMenuButtonView({
  allTags,
  tagsForFilter,
  setTagsForFilter,
  panelClassName,
}) {
  let l = React.useMemo(() => {
      let e = new Map();
      tagsForFilter.forEach((t) => e.set(t.id, true));
      return e;
    }, [tagsForFilter]),
    [d, u] = React.useState(""),
    p = React.useMemo(
      () =>
        d.trim()
          ? allTags.filter((e) =>
              e.name.toLowerCase().includes(d.toLowerCase()),
            )
          : allTags,
      [allTags, d],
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
          <input
            data-element-id="tag-filter-search-input"
            type="search"
            className="placeholder:text-slate-600 dark:placeholder:text-slate-400 focus:ring-2 focus:ring-blue-600 border-none bg-slate-100 dark:bg-white/10 w-full px-2 py-1.5 text-base sm:text-sm rounded-lg text-slate-900 dark:text-white"
            placeholder={i18n._({
              id: "PTtf3y",
            })}
            value={d}
            onChange={(e) => u(e.target.value)}
          />
          {p?.length > 0 ? (
            p.map((e) => (
              <div
                data-element-id="tag-filter-tag-menu-item"
                data-element-key={e.id}
                className="relative cursor-default flex items-center p-2 rounded-lg transition-all hover:bg-slate-100 dark:hover:bg-white/20"
                onClick={() => {
                  setTagsForFilter((t) =>
                    l.has(e.id) ? t.filter((t) => t.id !== e.id) : [...t, e],
                  );
                }}
                key={e.id}
              >
                <input
                  data-element-id="tag-filter-tag-checkbox"
                  type="checkbox"
                  className="h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-600 me-2"
                  checked={l.has(e.id)}
                  readOnly={true}
                />
                <span className="text-sm truncate">{e.name}</span>
              </div>
            ))
          ) : (
            <p className="py-2 text-sm text-gray-500 dark:text-gray-400 text-center">
              <Trans id="WRRjA9" />
            </p>
          )}
        </div>
        {tagsForFilter.length > 0 && ("" === d.trim() || p.length > 0) ? (
          <div className="px-2 py-1 border-t border-gray-200 dark:border-gray-700 w-full">
            <button
              data-element-id="tag-filter-clear-button"
              onClick={() => {
                setTagsForFilter([]);
              }}
              className="w-full py-1.5 px-2 text-sm text-red-600 dark:text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
            >
              <Trans id="Sje86b" />
            </button>
          </div>
        ) : null}
      </MenuItems>
    </Menu>
  );
}
