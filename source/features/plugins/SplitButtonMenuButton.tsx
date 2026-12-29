import { ChevronDownIcon } from "../../shared/icons/ChevronDownIcon.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ScreenReaderText } from "../../shared/ui/ScreenReaderText.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import {
  SplitButtonMenu,
  SplitButtonMenuPanel,
  SplitButtonTrigger,
} from "./SplitButtonMenuButtonElements.tsx";
import type { ElementType, Key, MouseEvent, MouseEventHandler, ReactNode } from "react";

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
  Icon: ElementType<any>;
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
    <Stack layout="inline" align="center" className={className}>
      <ThemedButton
        data-element-id={elementID}
        onClick={onClick}
        grow="fill"
        joined="start"
        disabled={disabled}
      >
        {children}
      </ThemedButton>
      <Dropdown position="relative" joined>
        <SplitButtonTrigger data-element-id="split-button-menu-button" disabled={disabled}>
          <ScreenReaderText>
            <Trans id="aR3Jrq" /* Open options */ />
          </ScreenReaderText>
          <ChevronDownIcon size="5" aria-hidden="true" />
        </SplitButtonTrigger>
        <SplitButtonMenuPanel data-element-id="split-button-menu" width="60">
          {items!.map(({ id, label, Icon, onClick }: LocalInput) => (
            <MenuItem disabled={disabled} key={id}>
              <SplitButtonMenu
                type="button"
                data-element-id="split-button-menu-item"
                data-element-key={id}
                onClick={onClick}
                disabled={disabled}
              >
                <Icon className="w-[18px] h-[18px] shrink-0" />
                {label}
              </SplitButtonMenu>
            </MenuItem>
          ))}
        </SplitButtonMenuPanel>
      </Dropdown>
    </Stack>
  );
}
