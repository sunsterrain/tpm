import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";

import { Dropdown } from "../components/ui/Dropdown.jsx";

import {
  SplitButtonMenu,
  SplitButtonMenuPanel,
  SplitButtonTrigger,
} from "./SplitButtonMenuButtonElements.jsx";
export function SplitButtonMenuButton({
  children,
  onClick,
  items,
  className,
  disabled = false,
  "data-element-id": elementID,
}) {
  return (
    <Stack layout="inline" align="center" className={joinClassNames(className)}>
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
        <SplitButtonTrigger
          data-element-id="split-button-menu-button"
          disabled={disabled}
        >
          <ScreenReaderText>
            <Trans id="aR3Jrq" /* Open options */ />
          </ScreenReaderText>
          <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
        </SplitButtonTrigger>
        <SplitButtonMenuPanel data-element-id="split-button-menu" width="60">
          {items.map(({ id, label, Icon: _Viewa, onClick }) => (
            <MenuItem disabled={disabled} key={id}>
              <SplitButtonMenu
                type="button"
                data-element-id="split-button-menu-item"
                data-element-key={id}
                onClick={onClick}
                disabled={disabled}
              >
                <_Viewa className="w-[18px] h-[18px] shrink-0" />
                {label}
              </SplitButtonMenu>
            </MenuItem>
          ))}
        </SplitButtonMenuPanel>
      </Dropdown>
    </Stack>
  );
}
