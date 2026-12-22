import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { getBlockTypeOptions } from "../Canvas.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
export function BlockTypeOnSelectView({ blockType, onSelect, disabled }) {
  let blockTypeOptions = getBlockTypeOptions(),
    found =
      blockTypeOptions.find(
        (blockTypeOption) => blockTypeOption.type === blockType,
      ) || blockTypeOptions[0];
  return (
    <Menu as="div" className="relative flex shrink-0">
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <MenuButton
            disabled={disabled}
            aria-label={i18n._({
              id: "_fn1Fe",
            })}
            data-tooltip-id={open ? undefined : "global"}
            data-tooltip-content={`${i18n._({
              id: "_fn1Fe",
            })}: ${found.label}`}
            className="h-7 flex items-center gap-1 rounded-lg px-1.5 text-gray-900 dark:text-white enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-50"
          >
            <Text className="w-5" layout="center" scale="sm" weight="medium">
              {found.symbol}
            </Text>
            <ChevronDownIcon className="h-3 w-3 text-gray-500" />
          </MenuButton>
          <MenuItems
            modal={false}
            portal={true}
            anchor="bottom start"
            className="z-[80] mt-1 w-44 p-1 overflow-hidden rounded-md bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
          >
            {blockTypeOptions.map((blockTypeOption) => (
              <MenuItem key={blockTypeOption.type}>
                <Button
                  type="button"
                  onClick={() => onSelect(blockTypeOption.type)}
                  rounded="sm"
                  layout="rowBetween"
                  fullWidth
                  padding="chip"
                  align="start"
                  className={joinClassNames(
                    "gap-3 py-1.5 data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                    found.type === blockTypeOption.type
                      ? "bg-gray-100 dark:bg-gray-700"
                      : "",
                  )}
                >
                  <span className={blockTypeOption.preview}>
                    {blockTypeOption.label}
                  </span>
                  {found.type === blockTypeOption.type ? (
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                  ) : null}
                </Button>
              </MenuItem>
            ))}
          </MenuItems>
        </ReactJsxRuntime.Fragment>
      )}
    </Menu>
  );
}
