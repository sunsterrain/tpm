import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { getBlockTypeOptions } from "./canvasHelpers.ts";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { Dropdown } from "../../shared/ui/Dropdown.tsx";
import { EditorMenuPanel } from "./ui/EditorMenuPanel.tsx";
import { TinyChevronDown } from "./ui/TinyChevronDown.tsx";
import {
  BlockTypeOptionButton,
  BlockTypeSymbol,
  TextStyleMenuButton,
} from "./BlockTypeOnSelectElements.tsx";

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
