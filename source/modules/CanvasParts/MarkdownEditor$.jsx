import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Canvas.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
export function MarkdownEditor$({ disabled, symbol, sections }) {
  return (
    <Menu as="div" className="relative shrink-0 @[50rem]/editor-toolbar:hidden">
      <MenuButton
        disabled={disabled}
        aria-label={i18n._({
          id: "maNyuq",
        })}
        className="flex h-9 items-center gap-1 rounded-md px-1.5 text-sm font-medium enabled:hover:bg-gray-200 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-50"
      >
        <Text as="span" layout="center" className="w-5">
          {symbol}
        </Text>
        <ChevronDownIcon className="h-3 w-3 text-gray-500" />
      </MenuButton>
      <MenuItems
        modal={false}
        portal={true}
        anchor="bottom start"
        className="z-[80] mt-1 w-60 max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-md bg-white p-1 shadow-lg ring-1 ring-black ring-opacity-5 [--anchor-max-height:60dvh] focus:outline-none dark:bg-zinc-900"
      >
        {sections
          .filter((section) => section.actions.length)
          .map((item, index) => (
            <div
              className={
                index
                  ? "mt-1 border-t border-gray-200 pt-1 dark:border-gray-700"
                  : ""
              }
              key={item.label}
            >
              <div className="px-2 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                {item.label}
              </div>
              {item.actions.map(
                ({ label, icon: _Viewr, symbol: symbol2, active, onClick }) => {
                  let value = null;
                  _Viewr
                    ? (value = <_Viewr className="h-4 w-4 shrink-0" />)
                    : symbol2 &&
                      (value = (
                        <Text
                          as="span"
                          scale="xs"
                          weight="medium"
                          noShrink
                          className="w-4"
                        >
                          {symbol2}
                        </Text>
                      ));
                  return (
                    <MenuItem key={label}>
                      <button
                        type="button"
                        onClick={onClick}
                        className={joinClassNames(
                          "flex min-h-10 w-full items-center gap-2 rounded px-2 py-2 text-start text-sm text-gray-900 data-[focus]:bg-gray-100 dark:text-gray-100 dark:data-[focus]:bg-zinc-700",
                          active ? "bg-gray-100 dark:bg-zinc-700" : "",
                        )}
                      >
                        {value}
                        <span className="flex-1">{label}</span>
                        {active ? (
                          <CheckIcon className="h-4 w-4 shrink-0" />
                        ) : null}
                      </button>
                    </MenuItem>
                  );
                },
              )}
            </div>
          ))}
      </MenuItems>
    </Menu>
  );
}
