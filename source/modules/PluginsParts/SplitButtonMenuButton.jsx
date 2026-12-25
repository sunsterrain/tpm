import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { ScreenReaderText } from "../components/ui/ScreenReaderText.jsx";
import { MenuItemButton } from "../components/ui/MenuItemButton.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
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
        <MenuTrigger
          data-element-id="split-button-menu-button"
          disabled={disabled}
          variant="primaryFlat"
          layout="inlineCenter"
          rounded="xl"
          transition="colors"
          padding="chip"
          outlineOffset
          disabledCursor
          fadedWhenDisabled
          h="10"
          outlineColor="blue"
          joined="end"
          sideLine="start"
          className="border-black/40 active:bg-blue-800"
        >
          <ScreenReaderText>
            <Trans id="aR3Jrq" /* Open options */ />
          </ScreenReaderText>
          <ChevronDownIcon className="w-5 h-5" aria-hidden="true" />
        </MenuTrigger>
        <MenuPanel
          data-element-id="split-button-menu"
          surface="popup"
          layout="columnCenter"
          placement="end"
          rounded="xl"
          padding="2"
          anchorGap="1"
          offset="2"
          layer="20"
          gap="1"
          width="60"
          flushSides
          smooth
        >
          {items.map(({ id, label, Icon: _Viewa, onClick }) => (
            <MenuItem disabled={disabled} key={id}>
              <MenuItemButton
                type="button"
                data-element-id="split-button-menu-item"
                data-element-key={id}
                rounded="lg"
                layout="rowStart"
                gap="2"
                scale="base"
                padding="slim"
                wrap="nowrap"
                onClick={onClick}
                disabled={disabled}
              >
                <_Viewa className="w-[18px] h-[18px] shrink-0" />
                {label}
              </MenuItemButton>
            </MenuItem>
          ))}
        </MenuPanel>
      </Dropdown>
    </Stack>
  );
}
