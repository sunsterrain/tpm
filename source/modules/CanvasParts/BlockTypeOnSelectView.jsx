import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { getBlockTypeOptions } from "../Canvas.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Menu, MenuButton, MenuItems, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function BlockTypeOnSelectView({ blockType, onSelect, disabled }) {
  let l = getBlockTypeOptions(),
    o = l.find((t) => t.type === blockType) || l[0];
  return (
    <Menu as="div" className="relative flex shrink-0">
      {({ open }) => (
        <ReactJsxRuntime.Fragment>
          <MenuButton
            disabled={disabled}
            aria-label={i18n._({
              id: "_fn1Fe",
            })}
            data-tooltip-id={open ? void 0 : "global"}
            data-tooltip-content={`${i18n._({
              id: "_fn1Fe",
            })}: ${o.label}`}
            className="h-7 flex items-center gap-1 rounded-lg px-1.5 text-gray-900 dark:text-white enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 disabled:opacity-50"
          >
            <span className="w-5 text-center text-sm font-medium">
              {o.symbol}
            </span>
            <ChevronDownIcon className="h-3 w-3 text-gray-500" />
          </MenuButton>
          <MenuItems
            modal={false}
            portal={true}
            anchor="bottom start"
            className="z-[80] mt-1 w-44 p-1 overflow-hidden rounded-md bg-white dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
          >
            {l.map((e) => (
              <MenuItem key={e.type}>
                <button
                  type="button"
                  onClick={() => onSelect(e.type)}
                  className={joinClassNames(
                    "flex w-full items-center justify-between gap-3 rounded px-2 py-1.5 text-start data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                    o.type === e.type ? "bg-gray-100 dark:bg-gray-700" : "",
                  )}
                >
                  <span className={e.preview}>{e.label}</span>
                  {o.type === e.type ? (
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                  ) : null}
                </button>
              </MenuItem>
            ))}
          </MenuItems>
        </ReactJsxRuntime.Fragment>
      )}
    </Menu>
  );
}
