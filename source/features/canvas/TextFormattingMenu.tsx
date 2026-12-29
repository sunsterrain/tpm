import { FormattingMenuGroup } from "./TextFormattingMenuElements.tsx";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../../shared/ui/Text.tsx";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { TinyChevronDown } from "./ui/TinyChevronDown.tsx";
import {
  InsertMenuButton,
  InsertMenuPanel,
  InsertMenuSectionLabel,
  InsertMenuSymbol,
  TextFormattingMenuButton,
} from "./TextFormattingMenuElements.tsx";

interface TextFormattingMenuProps {
  disabled: boolean;
  symbol: string;
  sections: { label: string; actions: any[] }[];
}

export function TextFormattingMenu({ disabled, symbol, sections }: TextFormattingMenuProps) {
  return (
    <Dropdown position="relative" noShrink className="@[50rem]/editor-toolbar:hidden">
      <TextFormattingMenuButton
        disabled={disabled}
        aria-label={i18n._({
          id: "maNyuq" /* Text formatting */,
        })}
      >
        <Text w="5" layout="center">
          {symbol}
        </Text>
        <TinyChevronDown />
      </TextFormattingMenuButton>
      <InsertMenuPanel modal={false} portal={true} anchor="bottom start" width="60">
        {sections
          .filter((section) => section.actions.length)
          .map((section, index) => (
            <FormattingMenuGroup separated={index} key={section.label}>
              <InsertMenuSectionLabel>{section.label}</InsertMenuSectionLabel>
              {section.actions.map(({ label, icon: Icon, symbol, active, onClick }) => {
                let actionIcon = null;
                if (Icon) {
                  actionIcon = <Icon className="h-4 w-4 shrink-0" />;
                } else if (symbol) {
                  actionIcon = <InsertMenuSymbol>{symbol}</InsertMenuSymbol>;
                }
                return (
                  <MenuItem key={label}>
                    <InsertMenuButton
                      type="button"
                      onClick={onClick}
                      focusRow="gray-100 | zinc-700"
                      minHeight="10"
                      active={active}
                    >
                      {actionIcon}
                      <Text grow>{label}</Text>
                      {active ? <CheckIcon size="4" noShrink /> : null}
                    </InsertMenuButton>
                  </MenuItem>
                );
              })}
            </FormattingMenuGroup>
          ))}
      </InsertMenuPanel>
    </Dropdown>
  );
}
