import type { IconComponent } from "../../shared/types";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { Menu, MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";

import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { MenuItemButton } from "../../shared/ui/MenuItemButton.tsx";
import { MenuPanel, type MenuPanelProps } from "../../shared/ui/MenuPanel.tsx";
import { MenuTrigger, type MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { Key, MouseEvent, MouseEventHandler, ReactNode } from "react";

function SplitButtonTrigger(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      variant="primaryFlat"
      className="inline-flex items-center justify-center rounded-xl transition-colors px-2 focus-visible:outline-offset-2 disabled:cursor-default disabled:opacity-50 h-10 focus-visible:outline-blue-600 rounded-s-none border-s border-black/40 active:bg-blue-800"
      {...props}
    />
  );
}

function SplitButtonMenuPanel(props: MenuPanelProps) {
  return (
    <MenuPanel
      surface="popup"
      {...props}
      className={joinClassNames(
        "flex flex-col justify-center absolute end-0 rounded-xl p-2 [--anchor-gap:1px] mt-2 z-20 gap-1 mx-0 antialiased",
        props.className,
      )}
    />
  );
}

interface SplitButtonMenuButtonProps {
  children: ReactNode;
  onClick: (event: MouseEvent<any>) => void;
  items: any;
  className: string;
  disabled?: boolean;
  "data-element-id": string;
}

interface LocalInput {
  id: Key;
  label: ReactNode;
  Icon: IconComponent;
  onClick: MouseEventHandler<HTMLButtonElement>;
}

export function SplitButtonMenuButton({
  children,
  onClick,
  items,
  className,
  disabled = false,
  "data-element-id": elementID,
}: SplitButtonMenuButtonProps) {
  return (
    <div className={`inline-flex items-center ${className ?? ""}`}>
      <ThemedButton
        data-element-id={elementID}
        onClick={onClick}
        className="grow rounded-e-none"
        disabled={disabled}
      >
        {children}
      </ThemedButton>
      <Menu as="div" className="relative -ms-px">
        <SplitButtonTrigger data-element-id="split-button-menu-button" disabled={disabled}>
          <ScreenReaderText>
            <Trans id="Open options" />
          </ScreenReaderText>
          <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
        </SplitButtonTrigger>
        <SplitButtonMenuPanel data-element-id="split-button-menu" className="w-60">
          {items!.map(({ id, label, Icon, onClick }: LocalInput) => (
            <MenuItem disabled={disabled} key={id}>
              <MenuItemButton
                className="rounded-lg flex items-center justify-start gap-2 text-base px-2 py-2 whitespace-nowrap"
                type="button"
                data-element-id="split-button-menu-item"
                data-element-key={id}
                onClick={onClick}
                disabled={disabled}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {label}
              </MenuItemButton>
            </MenuItem>
          ))}
        </SplitButtonMenuPanel>
      </Menu>
    </div>
  );
}
