import { TrashIcon } from "../icons/TrashIcon.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { EyeIcon } from "../icons/EyeIcon.jsx";
import { ShuffleIcon } from "../icons/ShuffleIcon.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import "../ChatPage.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { TextDirectionHook } from "../i18n/TextDirectionHook.jsx";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { DesktopOnlyText } from "../components/common/DesktopOnlyText.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
import { Text } from "../components/ui/Text.jsx";
export function BulkChatActions({
  selectedCount,
  contentWidth,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
  onIncludeInContext,
  onExcludeFromContext,
  onDelete,
  onExit,
}) {
  let { inlineStartPlace } = TextDirectionHook();
  return (
    <div className={joinClassNames("z-30 transition-all duration-300 px-4")}>
      <div
        className={joinClassNames(
          "mx-auto w-full hide-when-print transition-all pt-2.5",
        )}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <Stack
          layout="row"
          align="center"
          justify="between"
          gap="4"
          className="pb-4"
        >
          <Stack layout="row" align="center" gap="2">
            <Menu as="div" className="relative">
              <MenuButton
                data-element-id="chat-select-mode-selection-menu-button"
                as={ThemedButton}
                theme="transparent"
                className="truncate"
              >
                <Trans
                  id="6XtCKk"
                  values={{
                    selectedCount,
                  }}
                />
                <ChevronDownIcon className="w-4 h-4" />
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
                  data-element-id="chat-select-mode-selection-menu"
                  anchor="top start"
                  className="z-50 -mt-2 w-48 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-black/5 dark:ring-white/[15%] focus:outline-none p-1"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        data-element-id="chat-select-mode-select-all-menu-item"
                        onClick={onSelectAll}
                        className={joinClassNames(
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                        )}
                      >
                        <CheckIcon className="w-4 h-4" />
                        <Trans id="wgNoIs" />
                      </button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        data-element-id="chat-select-mode-deselect-all-menu-item"
                        onClick={onDeselectAll}
                        className={joinClassNames(
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                        )}
                      >
                        <CloseIcon className="w-4 h-4" />
                        <Trans id="U-R4tW" />
                      </button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        data-element-id="chat-select-mode-invert-menu-item"
                        onClick={onInvertSelections}
                        className={joinClassNames(
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                        )}
                      >
                        <ShuffleIcon className="w-4 h-4" />
                        <Trans id="IikikE" />
                      </button>
                    )}
                  </MenuItem>
                </MenuItems>
              </Transition>
            </Menu>
          </Stack>
          <Stack layout="row" align="center" gap="2">
            <Menu as="div" className="relative">
              <MenuButton
                data-element-id="chat-select-mode-bulk-menu-button"
                as={ThemedButton}
                theme="slate"
                className={joinClassNames(
                  0 === selectedCount ? "opacity-50 cursor-not-allowed" : "",
                  "truncate",
                )}
                disabled={0 === selectedCount}
              >
                <DesktopOnlyText>
                  <Trans id="PwAfFX" />
                </DesktopOnlyText>
                <MobileOnlyText>
                  <Trans id="r1LXoG" />
                </MobileOnlyText>
                <ChevronDownIcon className="w-4 h-4" />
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
                  data-element-id="chat-select-mode-bulk-menu"
                  anchor="top end"
                  className="z-50 -mt-2 w-48 rounded-xl bg-white dark:bg-[--main-dark-popup-color] shadow-lg ring-1 ring-black/5 dark:ring-white/[15%] focus:outline-none p-1"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        data-element-id="chat-select-mode-include-menu-item"
                        onClick={onIncludeInContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "Pp3b0e",
                        })}
                        data-tooltip-place={inlineStartPlace}
                        className={joinClassNames(
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                        )}
                      >
                        <EyeIcon className="w-4 h-4" />
                        <Trans id="8W_ZNi" />
                      </button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <button
                        data-element-id="chat-select-mode-exclude-menu-item"
                        onClick={onExcludeFromContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "9vsDNo",
                        })}
                        data-tooltip-place={inlineStartPlace}
                        className={joinClassNames(
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                          "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                        )}
                      >
                        <EyeOffIcon className="w-4 h-4" />
                        <Trans id="9q4vMl" />
                      </button>
                    )}
                  </MenuItem>
                  <div className={""}>
                    <ConfirmationButton
                      data-element-id="chat-select-mode-delete-menu-item"
                      onConfirmed={onDelete}
                      className={joinClassNames(
                        "text-red-600 dark:text-red-400 hover:bg-red-500/20 dark:hover:bg-red-500/20",
                        "group flex w-full items-center gap-2 rounded-md px-2 py-2 text-sm",
                      )}
                      confirmText={() => (
                        <Text as="span" weight="semibold">
                          <Trans id="Aqw8Kb" />
                        </Text>
                      )}
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="cnGeoo" />
                    </ConfirmationButton>
                  </div>
                </MenuItems>
              </Transition>
            </Menu>
            <ThemedButton
              data-element-id="chat-select-mode-exit-button"
              onClick={onExit}
              theme="transparent"
              className="truncate"
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="ydzS9x" />
            </ThemedButton>
          </Stack>
        </Stack>
      </div>
    </div>
  );
}
