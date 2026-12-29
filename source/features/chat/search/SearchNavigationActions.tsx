import { ComboboxOption } from "@headlessui/react";

import type { ComponentProps } from "react";

import { StatusDot } from "../../../shared/ui/StatusDot.tsx";

import { PinActionButton } from "../ui/PinActionButton.tsx";
import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.tsx";
import { PinnedIcon } from "../ui/PinnedIcon.tsx";

interface SearchNavigationActionsProps {
  matchingNavItems: Record<string, any>[];
  i18n: I18n;
  hasOutputEffect: boolean;
  renderShortcut: any;
  hiddenInputActions: string[];
  setHiddenInputActions: (value: (previousHiddenInputActions: any[]) => any[]) => void;
}

export function SearchNavigationActions({
  matchingNavItems,
  i18n,
  hasOutputEffect,
  renderShortcut,
  hiddenInputActions,
  setHiddenInputActions,
}: SearchNavigationActionsProps) {
  return (
    <div>
      {matchingNavItems.map((navItem) => (
        <SearchActionItemIdOption
          data-element-key={navItem.id}
          data-element-id={`search-action-${navItem.id}`}
          as="div"
          value={{
            action: navItem.id,
          }}
          key={navItem.id}
        >
          <SearchResultRow>
            <navItem.icon className="w-[18px] h-[18px] shrink-0" />
            <span>{i18n._(navItem.titleMsg)}</span>
            {navItem.id === "open-output-settings" && hasOutputEffect ? (
              <StatusDot tone="attention" />
            ) : null}
            {renderShortcut && navItem.shortcutID ? (
              <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                {renderShortcut(navItem.shortcutID)}
              </span>
            ) : null}
          </SearchResultRow>
          <div className="px-1 py-1 w-fit">
            <PinActionButton
              data-element-id="search-action-pin-button"
              aria-label={
                hiddenInputActions.includes(navItem.id)
                  ? CoreI18n._("Pin this action")
                  : CoreI18n._("Unpin this action")
              }
              onPointerDown={(event) => {
                event.stopPropagation();
                event.preventDefault();
                setHiddenInputActions((previousHiddenInputActions) =>
                  previousHiddenInputActions.includes(navItem.id)
                    ? previousHiddenInputActions.filter(
                        (previousHiddenInputAction) => previousHiddenInputAction !== navItem.id,
                      )
                    : [...previousHiddenInputActions, navItem.id],
                );
              }}
              onClick={(event) => {
                event.stopPropagation();
              }}
            >
              {hiddenInputActions.includes(navItem.id) ? <UnpinnedIcon /> : <PinnedIcon />}
            </PinActionButton>
          </div>
        </SearchActionItemIdOption>
      ))}
    </div>
  );
}

function SearchActionItemIdOption(props: ComponentProps<typeof ComboboxOption>) {
  return (
    <ComboboxOption
      className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 hover:bg-slate-900/10 active:bg-slate-900/[15%] dark:hover:bg-white/20 dark:active:bg-white/25 flex items-center justify-between text-base sm:text-sm font-normal rounded-[10px] gap-2 w-full cursor-pointer transition-colors"
      {...props}
    />
  );
}

function SearchResultRow(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center px-2 py-2.5 gap-2 text-start flex-1 text-sm font-normal antialiased"
      {...props}
    />
  );
}
