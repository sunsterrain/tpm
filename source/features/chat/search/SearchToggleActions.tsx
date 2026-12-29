import { Field, Label, Switch } from "@headlessui/react";
import { joinClassNames } from "../../../shared/utils/joinClassNames.ts";
import type { ComponentProps } from "react";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { HoverInfoIcon } from "../ui/HoverInfoIcon.tsx";

import { ScreenReaderText } from "../../../shared/ui/ScreenReaderText.tsx";
import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { ToggleKnob } from "../../../shared/ui/text/ToggleKnob.tsx";

import { PinActionButton } from "../ui/PinActionButton.tsx";
import { UnpinnedIcon } from "../ui/UnpinnedIcon.tsx";
import { PinnedIcon } from "../ui/PinnedIcon.tsx";

function SearchOptionSwitch({
  on,
  ...props
}: Omit<ComponentProps<typeof Switch>, "on"> & { on: boolean }) {
  return (
    <Switch
      className={joinClassNames(
        on
          ? "bg-blue-600 border-transparent"
          : "bg-slate-100 border-slate-400 dark:bg-slate-950 dark:border-slate-600",
        "focus-visible:outline-2 focus-visible:outline-blue-600 focus-visible:outline-offset-2 h-6 w-10 group cursor-pointer relative inline-flex items-center flex-shrink-0 rounded-full border transition-all duration-200 ease-in-out",
      )}
      {...props}
    />
  );
}

interface SearchToggleActionsProps {
  matchingToggleItems: Record<string, any>[];
  i18n: I18n;
  renderShortcut: any;
  toggleActions: any;
  hiddenInputActions: string[];
  setHiddenInputActions: (value: (previousHiddenInputActions: any[]) => any[]) => void;
}

export function SearchToggleActions({
  matchingToggleItems,
  i18n,
  renderShortcut,
  toggleActions,
  hiddenInputActions,
  setHiddenInputActions,
}: SearchToggleActionsProps) {
  return (
    <div>
      {matchingToggleItems.map((toggleItem) => (
        <SearchToggleActionItem
          data-element-id="search-toggle-action-item"
          data-element-key={toggleItem.id}
          key={toggleItem.id}
        >
          <DisableField>
            <SearchActionLabel>
              <toggleItem.icon className="w-[18px] h-[18px] shrink-0" />
              <span>{i18n._(toggleItem.titleMsg)}</span>
              {toggleItem?.note ? (
                <HoverInfoIcon
                  {...tooltip(i18n._(toggleItem.note))}
                  aria-label={i18n._(toggleItem.note)}
                />
              ) : null}
              {renderShortcut && toggleItem.shortcutID ? (
                <span className="font-normal text-slate-500 dark:text-slate-400 text-xs">
                  {renderShortcut(toggleItem.shortcutID)}
                </span>
              ) : null}
            </SearchActionLabel>
            <SearchOptionSwitch
              checked={toggleActions[toggleItem.id].enabled}
              onChange={toggleActions[toggleItem.id].setEnabled}
              on={toggleActions[toggleItem.id].enabled}
              data-element-id={
                toggleActions[toggleItem.id].enabled
                  ? "plugins-switch-enabled"
                  : "plugins-switch-disabled"
              }
            >
              <ScreenReaderText>
                {toggleActions[toggleItem.id].enabled
                  ? CoreI18n._("Disable")
                  : CoreI18n._("Enable")}{" "}
                {i18n._(toggleItem.titleMsg)}
              </ScreenReaderText>
              <ToggleKnob
                aria-hidden="true"
                style={{
                  transform: toggleActions[toggleItem.id].enabled
                    ? "translateX(19px)"
                    : "translateX(3px)",
                }}
                className={`h-4 w-4 ring-0 duration-200 ease-in-out transform ${toggleActions[toggleItem.id].enabled ? "bg-white" : "bg-slate-600 dark:bg-slate-400"}`}
              />
            </SearchOptionSwitch>
          </DisableField>
          <div className="px-1 py-1 w-fit">
            <PinActionButton
              data-element-id="search-toggle-action-pin-button"
              aria-label={
                hiddenInputActions.includes(toggleItem.id)
                  ? CoreI18n._("Pin this action")
                  : CoreI18n._("Unpin this action")
              }
              onPointerDown={(event) => {
                event.stopPropagation();
                event.preventDefault();
                setHiddenInputActions((previousHiddenInputActions) =>
                  previousHiddenInputActions.includes(toggleItem.id)
                    ? previousHiddenInputActions.filter(
                        (previousHiddenInputAction) => previousHiddenInputAction !== toggleItem.id,
                      )
                    : [...previousHiddenInputActions, toggleItem.id],
                );
              }}
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="w-fit"
            >
              {hiddenInputActions.includes(toggleItem.id) ? <UnpinnedIcon /> : <PinnedIcon />}
            </PinActionButton>
          </div>
        </SearchToggleActionItem>
      ))}
    </div>
  );
}

function SearchToggleActionItem(props: ComponentProps<"div">) {
  return (
    <div
      className="data-[focus]:bg-slate-900/10 dark:data-[focus]:bg-white/20 active:bg-slate-900/[15%] dark:active:bg-white/25 dark:hover:bg-white/20 hover:bg-slate-900/10 text-base sm:text-sm text-slate-900 dark:text-white flex items-center justify-between gap-1 rounded-[10px] font-normal cursor-default transition-colors"
      {...props}
    />
  );
}

function DisableField(props: ComponentProps<typeof Field>) {
  return <Field className="flex-1 flex items-center flex-shrink-0 gap-x-2" {...props} />;
}

function SearchActionLabel(props: ComponentProps<typeof Label>) {
  return (
    <Label
      className="px-2 py-2.5 gap-2 flex items-center text-start flex-1 text-sm font-normal antialiased"
      {...props}
    />
  );
}
