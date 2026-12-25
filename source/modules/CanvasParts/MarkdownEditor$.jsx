import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import "../Canvas.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
export function MarkdownEditor$({ disabled, symbol, sections }) {
  return (
    <Dropdown
      position="relative"
      noShrink
      className="@[50rem]/editor-toolbar:hidden"
    >
      <MenuTrigger
        disabled={disabled}
        aria-label={i18n._({
          id: "maNyuq" /* Text formatting */,
        })}
        focusOutline="blueStrong"
        layout="row"
        rounded="md"
        weight="medium"
        gap="1"
        scale="sm"
        fadedWhenDisabled
        h="9"
        px="1.5"
        className="enabled:hover:bg-gray-200 dark:enabled:hover:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      >
        <Text w="5" layout="center">
          {symbol}
        </Text>
        <ChevronDownIcon className="h-3 w-3 text-gray-500" />
      </MenuTrigger>
      <MenuPanel
        modal={false}
        portal={true}
        anchor="bottom start"
        surface="editor"
        rounded="md"
        padding="1"
        offset="1"
        layer="80"
        width="60"
        scroll="y"
        className="max-w-[calc(100vw-2rem)] overscroll-contain [--anchor-max-height:60dvh]"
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
              <Stack
                px="2"
                py="1.5"
                textSize="xs"
                weight="medium"
                tone="grayMuted"
              >
                {section.label}
              </Stack>
              {section.actions.map(
                ({ label, icon: _Viewr, symbol, active, onClick }) => {
                  let textNode = null;
                  if (_Viewr) {
                    textNode = <_Viewr className="h-4 w-4 shrink-0" />;
                  } else if (symbol) {
                    textNode = (
                      <Text className="w-4" noShrink scale="xs" weight="medium">
                        {symbol}
                      </Text>
                    );
                  }
                  return (
                    <MenuItem key={label}>
                      <Button
                        type="button"
                        onClick={onClick}
                        rounded="sm"
                        layout="row"
                        gap="2"
                        fullWidth
                        scale="sm"
                        padding="slim"
                        align="start"
                        tone="grayStrongSoft"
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
                      </Button>
                    </MenuItem>
                  );
                },
              )}
            </div>
          ))}
      </MenuPanel>
    </Dropdown>
  );
}
