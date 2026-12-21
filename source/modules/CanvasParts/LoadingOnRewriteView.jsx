import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../Canvas.jsx";
import { MagicWandIcon } from "../ChatStorage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
export const LoadingOnRewriteView = ({
  loading,
  onRewrite,
  onEnterCustomPrompt,
  actions,
  variant = "default",
}) => {
  let matches = "black" === variant;
  return (
    <ReactJsxRuntime.Fragment>
      <fieldset
        className={joinClassNames(
          "flex h-7 shrink-0 rounded-md border disabled:opacity-50",
          matches
            ? "border-slate-900 bg-slate-900 text-white shadow-sm dark:border-white/20"
            : "border-gray-200 bg-white text-gray-700 dark:border-gray-500 dark:bg-zinc-900 dark:text-gray-200",
        )}
        disabled={loading}
      >
        <button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRewrite()}
          className={joinClassNames(
            "relative flex items-center gap-1.5 whitespace-nowrap rounded-s-md px-2 text-xs font-medium focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
            matches
              ? "enabled:hover:bg-white/10"
              : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
          )}
        >
          <MagicWandIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <Trans id="HLaotW" />
        </button>
        <Menu as="div" className="relative flex text-start ms-auto z-10">
          <MenuButton
            disabled={loading}
            aria-label={i18n._({
              id: "2-YHv5",
            })}
            className={joinClassNames(
              "relative flex w-6 items-center justify-center rounded-e-md border-s focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
              matches
                ? "border-white/20 enabled:hover:bg-white/10 data-[open]:bg-white/10"
                : "border-gray-200 dark:border-gray-500 enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-100 dark:data-[open]:bg-zinc-700",
            )}
          >
            <ChevronDownIcon aria-hidden="true" className="h-3 w-3" />
          </MenuButton>
          <Transition
            as={React.Fragment}
            enter="transition ease-out duration-100"
            enterFrom="transform opacity-0 scale-95"
            enterTo="transform opacity-100 scale-100"
            leave="transition ease-in duration-75"
            leaveFrom="transform opacity-100 scale-100"
            leaveTo="transform opacity-0 scale-95"
          >
            <MenuItems
              modal={false}
              portal={true}
              anchor="bottom end"
              className="z-[80] mt-1 w-52 origin-top-right overflow-hidden rounded-md bg-white p-1 dark:bg-zinc-900 shadow-lg ring-1 ring-black ring-opacity-5 focus:outline-none"
            >
              <div>
                {actions.map((action) => (
                  <MenuItem key={action.prompt}>
                    <button
                      onClick={() => {
                        onRewrite(action.prompt);
                      }}
                      className={joinClassNames(
                        "flex w-full items-center justify-between rounded px-2 py-1.5 text-sm font-normal cursor-pointer gap-2",
                        "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                        "whitespace-nowrap text-start",
                      )}
                    >
                      <span>{action.label}</span>
                    </button>
                  </MenuItem>
                ))}
                <div className="my-1 border-t border-gray-200 dark:border-gray-700" />
                <MenuItem>
                  <button
                    onClick={() => {
                      onEnterCustomPrompt();
                    }}
                    className={joinClassNames(
                      "flex w-full items-center justify-between rounded px-2 py-1.5 text-sm font-normal cursor-pointer gap-2",
                      "data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                      "whitespace-nowrap text-start",
                    )}
                  >
                    <span>
                      <Trans id="9oAIYm" />
                    </span>
                  </button>
                </MenuItem>
              </div>
            </MenuItems>
          </Transition>
        </Menu>
      </fieldset>
    </ReactJsxRuntime.Fragment>
  );
};
