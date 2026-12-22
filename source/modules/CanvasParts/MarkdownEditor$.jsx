import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Canvas.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        <Text className="w-5" layout="center">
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
              <Stack
                px="2"
                py="1.5"
                textSize="xs"
                weight="medium"
                className="text-gray-500 dark:text-gray-400"
              >
                {item.label}
              </Stack>
              {item.actions.map(
                ({ label, icon: _Viewr, symbol: symbol2, active, onClick }) => {
                  let value = null;
                  _Viewr
                    ? (value = <_Viewr className="h-4 w-4 shrink-0" />)
                    : symbol2 &&
                      (value = (
                        <Text
                          className="w-4"
                          noShrink
                          scale="xs"
                          weight="medium"
                        >
                          {symbol2}
                        </Text>
                      ));
                  return (
                    <MenuItem key={label}>
                      <Button
                        type="button"
                        onClick={onClick}
                        rounded="sm"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        align="start"
                        className={joinClassNames(
                          "min-h-10 text-gray-900 data-[focus]:bg-gray-100 dark:text-gray-100 dark:data-[focus]:bg-zinc-700",
                          active ? "bg-gray-100 dark:bg-zinc-700" : "",
                        )}
                      >
                        {value}
                        <Text grow>{label}</Text>
                        {active ? (
                          <CheckIcon className="h-4 w-4 shrink-0" />
                        ) : null}
                      </Button>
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
