import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { getBlockTypeOptions } from "./canvasHelpers.ts";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { EditorMenuPanel } from "./ui/EditorMenuPanel.tsx";
import { TinyChevronDown } from "./ui/TinyChevronDown.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import { MenuTrigger } from "../../shared/ui/MenuTrigger.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function TextStyleMenuButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      focusOutline="blueStrong"
      layout="row"
      tone="grayStrong"
      rounded="lg"
      gap="1"
      fadedWhenDisabled
      h="7"
      px="1.5"
      className="enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      {...props}
    />
  );
}

function BlockTypeSymbol(props: TextProps) {
  return <Text w="5" layout="center" scale="sm" weight="medium" {...props} />;
}

function BlockTypeOptionButton(props: ButtonProps) {
  return (
    <Button
      rounded="sm"
      layout="rowBetween"
      fullWidth
      padding="chip"
      align="start"
      focusRow="gray"
      gap="3"
      py="1.5"
      {...props}
    />
  );
}

interface BlockTypeOnSelectProps {
  blockType: string;
  onSelect: (blockType: string) => void;
  disabled: boolean;
}

export function BlockTypeOnSelect({ blockType, onSelect, disabled }: BlockTypeOnSelectProps) {
  const blockTypeOptions = getBlockTypeOptions();
  const selectedBlockType =
    blockTypeOptions.find((blockTypeOption) => blockTypeOption.type === blockType) ||
    blockTypeOptions[0];
  return (
    <Dropdown position="relative" layout="row" noShrink>
      {({ open }) => (
        <>
          <TextStyleMenuButton
            disabled={disabled}
            aria-label={i18n._({
              id: "_fn1Fe" /* Text style */,
            })}
            data-tooltip-id={open ? undefined : "global"}
            data-tooltip-content={`${i18n._({
              id: "_fn1Fe" /* Text style */,
            })}: ${selectedBlockType.label}`}
          >
            <BlockTypeSymbol>{selectedBlockType.symbol}</BlockTypeSymbol>
            <TinyChevronDown />
          </TextStyleMenuButton>
          <EditorMenuPanel modal={false} portal={true} anchor="bottom start" width="44">
            {blockTypeOptions.map((blockTypeOption) => (
              <MenuItem key={blockTypeOption.type}>
                <BlockTypeOptionButton
                  type="button"
                  onClick={() => onSelect(blockTypeOption.type)}
                  fill={selectedBlockType.type === blockTypeOption.type ? "grayDim" : undefined}
                >
                  <span className={blockTypeOption.preview}>{blockTypeOption.label}</span>
                  {selectedBlockType.type === blockTypeOption.type ? (
                    <CheckIcon size="3.5" noShrink />
                  ) : null}
                </BlockTypeOptionButton>
              </MenuItem>
            ))}
          </EditorMenuPanel>
        </>
      )}
    </Dropdown>
  );
}
