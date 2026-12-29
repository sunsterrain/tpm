import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { type MenuTriggerProps, MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { type MenuPanelProps, MenuPanel } from "../../shared/ui/MenuPanel.tsx";
import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import type { ComponentProps } from "react";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";

import { TinyChevronDown } from "./ui/TinyChevronDown.tsx";

interface TextFormattingMenuProps {
  disabled: boolean;
  symbol: string;
  sections: { label: string; actions: any[] }[];
}

export function TextFormattingMenu({ disabled, symbol, sections }: TextFormattingMenuProps) {
  return (
    <Menu as="div" className="relative shrink-0 @[50rem]/editor-toolbar:hidden">
      <TextFormattingMenuButton disabled={disabled} aria-label={i18n._("Text formatting")}>
        <span className="w-5 text-center">{symbol}</span>
        <TinyChevronDown />
      </TextFormattingMenuButton>
      <InsertMenuPanel modal={false} portal={true} anchor="bottom start" className="w-60">
        {sections
          .filter((section) => section.actions.length)
          .map((section, index) => (
            <FormattingMenuGroup separated={index} key={section.label}>
              <div className="px-2 py-1.5 text-xs font-medium text-gray-500 dark:text-gray-400">
                {section.label}
              </div>
              {section.actions.map(({ label, icon: Icon, symbol, active, onClick }) => {
                let actionIcon = null;
                if (Icon) {
                  actionIcon = <Icon className="h-4 w-4 shrink-0" />;
                } else if (symbol) {
                  actionIcon = <span className="w-4 shrink-0 text-xs font-medium">{symbol}</span>;
                }
                return (
                  <MenuItem key={label}>
                    <InsertMenuButton
                      type="button"
                      onClick={onClick}
                      className="data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-700 min-h-10"
                      active={active}
                    >
                      {actionIcon}
                      <span className="flex-1">{label}</span>
                      {active ? <CheckIcon className="w-4 h-4 shrink-0" /> : null}
                    </InsertMenuButton>
                  </MenuItem>
                );
              })}
            </FormattingMenuGroup>
          ))}
      </InsertMenuPanel>
    </Menu>
  );
}

function TextFormattingMenuButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 flex items-center rounded-md font-medium gap-1 text-sm disabled:opacity-50 h-9 px-1.5 enabled:hover:bg-gray-200 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      {...props}
    />
  );
}

function InsertMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="editor"
      {...props}
      className={joinClassNames(
        "rounded-md p-1 mt-1 z-[80] overflow-y-auto max-w-[calc(100vw-2rem)] overscroll-contain [--anchor-max-height:60dvh]",
        props.className,
      )}
    />
  );
}

function InsertMenuButton({ active, ...props }: Omit<ButtonProps, "active"> & { active: boolean }) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        `rounded flex items-center gap-2 w-full text-sm px-2 py-2 text-start text-gray-900 dark:text-gray-100 ${active ? "bg-gray-100 dark:bg-zinc-700" : ""}`,
        props.className,
      )}
    />
  );
}

function FormattingMenuGroup({
  separated,
  ...props
}: Omit<ComponentProps<"div">, "separated"> & { separated: number }) {
  return (
    <div
      className={separated ? "mt-1 border-t border-gray-200 pt-1 dark:border-gray-700" : ""}
      {...props}
    />
  );
}
