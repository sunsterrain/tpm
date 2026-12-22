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
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { useTextDirection } from "../i18n/TextDirectionHook.jsx";
import {
  Menu,
  MenuButton,
  MenuItems,
  MenuItem,
  Transition,
} from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Fragment } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Text } from "../components/ui/Text.jsx";
import { MobileOnlyText } from "../components/common/MobileOnlyText.jsx";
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
  const { inlineStartPlace } = useTextDirection();
  return (
    <div className={joinClassNames("z-30 transition-all duration-300 px-4")}>
      <Stack
        fullWidth
        mx="auto"
        pt="2.5"
        className={joinClassNames("hide-when-print transition-all")}
        style={{
          maxWidth: contentWidth,
        }}
      >
        <SplitRow gap="4" pb="4">
          <Row gap="2">
            <Menu as="div" className="relative">
              <MenuButton
                data-element-id="chat-select-mode-selection-menu-button"
                as={ThemedButton}
                theme="transparent"
                className="truncate"
              >
                <Trans
                  id="6XtCKk"
                  /* {selectedCount} selected */ values={{
                    selectedCount,
                  }}
                />
                <ChevronDownIcon className="w-4 h-4" />
              </MenuButton>
              <Transition
                as={Fragment}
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
                      <Button
                        data-element-id="chat-select-mode-select-all-menu-item"
                        onClick={onSelectAll}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "group",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        <CheckIcon className="w-4 h-4" />
                        <Trans id="wgNoIs" /* Select all */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-deselect-all-menu-item"
                        onClick={onDeselectAll}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "group",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        <CloseIcon className="w-4 h-4" />
                        <Trans id="U-R4tW" /* Deselect all */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-invert-menu-item"
                        onClick={onInvertSelections}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "group",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        <ShuffleIcon className="w-4 h-4" />
                        <Trans id="IikikE" /* Invert selections */ />
                      </Button>
                    )}
                  </MenuItem>
                </MenuItems>
              </Transition>
            </Menu>
          </Row>
          <Row gap="2">
            <Menu as="div" className="relative">
              <MenuButton
                data-element-id="chat-select-mode-bulk-menu-button"
                as={ThemedButton}
                theme="slate"
                className={joinClassNames(
                  selectedCount === 0 ? "opacity-50 cursor-not-allowed" : "",
                  "truncate",
                )}
                disabled={selectedCount === 0}
              >
                <Text hidden className="sm:inline">
                  <Trans id="PwAfFX" /* Bulk actions */ />
                </Text>
                <MobileOnlyText>
                  <Trans id="r1LXoG" /* Bulk */ />
                </MobileOnlyText>
                <ChevronDownIcon className="w-4 h-4" />
              </MenuButton>
              <Transition
                as={Fragment}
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
                      <Button
                        data-element-id="chat-select-mode-include-menu-item"
                        onClick={onIncludeInContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "Pp3b0e" /* Include selected messages in the conversation context so the AI can see them in future res... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "group",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        <EyeIcon className="w-4 h-4" />
                        <Trans id="8W_ZNi" /* Include in context */ />
                      </Button>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <Button
                        data-element-id="chat-select-mode-exclude-menu-item"
                        onClick={onExcludeFromContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "9vsDNo" /* Exclude selected messages from the conversation context so the AI won't see them in future... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        rounded="md"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        className={joinClassNames(
                          "group",
                          focus
                            ? "bg-slate-900/20 dark:bg-white/20"
                            : "text-slate-900 dark:text-white",
                        )}
                      >
                        <EyeOffIcon className="w-4 h-4" />
                        <Trans id="9q4vMl" /* Exclude from context */ />
                      </Button>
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
                        <Text weight="semibold">
                          <Trans id="Aqw8Kb" /* Sure? */ />
                        </Text>
                      )}
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="cnGeoo" /* Delete */ />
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
              <Trans id="ydzS9x" /* Exit */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      </Stack>
    </div>
  );
}
