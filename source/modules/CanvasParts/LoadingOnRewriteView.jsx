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
import { Button } from "../components/ui/Button.jsx";
export const LoadingOnRewriteView = ({
  loading,
  onRewrite,
  onEnterCustomPrompt,
  actions,
  variant = "default",
}) => {
  let matches = variant === "black";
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
        <Button
          type="button"
          onMouseDown={(event) => event.preventDefault()}
          onClick={() => onRewrite()}
          weight="medium"
          layout="row"
          gap="1.5"
          scale="xs"
          padding="chip"
          wrap="nowrap"
          position="relative"
          className={joinClassNames(
            "rounded-s-md focus-visible:z-10 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600",
            matches
              ? "enabled:hover:bg-white/10"
              : "enabled:hover:bg-gray-100 dark:enabled:hover:bg-zinc-700",
          )}
        >
          <MagicWandIcon className="h-3.5 w-3.5" aria-hidden="true" />
          <Trans id="HLaotW" />
        </Button>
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
                    <Button
                      onClick={() => {
                        onRewrite(action.prompt);
                      }}
                      rounded="sm"
                      weight="normal"
                      layout="rowBetween"
                      gap="2"
                      fullWidth
                      scale="sm"
                      padding="chip"
                      align="start"
                      cursor="pointer"
                      wrap="nowrap"
                      className={joinClassNames(
                        "py-1.5 data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                      )}
                    >
                      <span>{action.label}</span>
                    </Button>
                  </MenuItem>
                ))}
                <div className="my-1 border-t border-gray-200 dark:border-gray-700" />
                <MenuItem>
                  <Button
                    onClick={() => {
                      onEnterCustomPrompt();
                    }}
                    rounded="sm"
                    weight="normal"
                    layout="rowBetween"
                    gap="2"
                    fullWidth
                    scale="sm"
                    padding="chip"
                    align="start"
                    cursor="pointer"
                    wrap="nowrap"
                    className={joinClassNames(
                      "py-1.5 data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700",
                    )}
                  >
                    <span>
                      <Trans id="9oAIYm" />
                    </span>
                  </Button>
                </MenuItem>
              </div>
            </MenuItems>
          </Transition>
        </Menu>
      </fieldset>
    </ReactJsxRuntime.Fragment>
  );
};
