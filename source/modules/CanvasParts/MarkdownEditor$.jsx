import { CheckIcon } from "../icons/CheckIcon.jsx";

import "../Canvas.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";

import { Dropdown } from "../components/ui/Dropdown.jsx";

import { TinyChevronDown } from "../components/icons/TinyChevronDown.jsx";
import {
  InsertMenuButton,
  InsertMenuPanel,
  InsertMenuSectionLabel,
  InsertMenuSymbol,
  TextFormattingMenuButton,
} from "./MarkdownEditor$Elements.jsx";
export function MarkdownEditor$({ disabled, symbol, sections }) {
  return (
    <Dropdown
      position="relative"
      noShrink
      className="@[50rem]/editor-toolbar:hidden"
    >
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
      <InsertMenuPanel
        modal={false}
        portal={true}
        anchor="bottom start"
        width="60"
      >
        {sections
          .filter((section) => section.actions.length)
          .map((section, index) => (
            <div
              className={
                index
                  ? "mt-1 border-t border-gray-200 pt-1 dark:border-gray-700"
                  : ""
              }
              key={section.label}
            >
              <InsertMenuSectionLabel>{section.label}</InsertMenuSectionLabel>
              {section.actions.map(
                ({ label, icon: _Viewr, symbol, active, onClick }) => {
                  let textNode = null;
                  if (_Viewr) {
                    textNode = <_Viewr className="h-4 w-4 shrink-0" />;
                  } else if (symbol) {
                    textNode = <InsertMenuSymbol>{symbol}</InsertMenuSymbol>;
                  }
                  return (
                    <MenuItem key={label}>
                      <InsertMenuButton
                        type="button"
                        onClick={onClick}
                        className={joinClassNames(
                          "min-h-10 data-[focus]:bg-gray-100 dark:data-[focus]:bg-zinc-700",
                          active ? "bg-gray-100 dark:bg-zinc-700" : "",
                        )}
                      >
                        {textNode}
                        <Text grow>{label}</Text>
                        {active ? (
                          <CheckIcon className="h-4 w-4 shrink-0" />
                        ) : null}
                      </InsertMenuButton>
                    </MenuItem>
                  );
                },
              )}
            </div>
          ))}
      </InsertMenuPanel>
    </Dropdown>
  );
}
