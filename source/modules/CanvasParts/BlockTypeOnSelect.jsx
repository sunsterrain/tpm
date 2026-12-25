import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { getBlockTypeOptions } from "../Canvas.jsx";
import "../ChatUtilities.jsx";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
export function BlockTypeOnSelect({ blockType, onSelect, disabled }) {
  const blockTypeOptions = getBlockTypeOptions();
  const found =
    blockTypeOptions.find(
      (blockTypeOption) => blockTypeOption.type === blockType,
    ) || blockTypeOptions[0];
  return (
    <Dropdown position="relative" layout="row" noShrink>
      {({ open }) => (
        <>
          <MenuTrigger
            disabled={disabled}
            aria-label={i18n._({
              id: "_fn1Fe" /* Text style */,
            })}
            data-tooltip-id={open ? undefined : "global"}
            data-tooltip-content={`${i18n._({
              id: "_fn1Fe" /* Text style */,
            })}: ${found.label}`}
            focusOutline="blueStrong"
            layout="row"
            tone="grayStrong"
            rounded="lg"
            gap="1"
            fadedWhenDisabled
            h="7"
            px="1.5"
            className="enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
          >
            <Text w="5" layout="center" scale="sm" weight="medium">
              {found.symbol}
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
            width="44"
            scroll="hidden"
          >
            {blockTypeOptions.map((blockTypeOption) => (
              <MenuItem key={blockTypeOption.type}>
                <Button
                  type="button"
                  onClick={() => onSelect(blockTypeOption.type)}
                  rounded="sm"
                  layout="rowBetween"
                  fullWidth
                  padding="chip"
                  align="start"
                  focusRow="gray"
                  gap="3"
                  py="1.5"
                  fill={
                    found.type === blockTypeOption.type ? "grayDim" : undefined
                  }
                >
                  <span className={blockTypeOption.preview}>
                    {blockTypeOption.label}
                  </span>
                  {found.type === blockTypeOption.type ? (
                    <CheckIcon className="h-3.5 w-3.5 shrink-0" />
                  ) : null}
                </Button>
              </MenuItem>
            ))}
          </MenuPanel>
        </>
      )}
    </Dropdown>
  );
}
