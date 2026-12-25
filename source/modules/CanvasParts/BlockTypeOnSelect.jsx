import { CheckIcon } from "../icons/CheckIcon.jsx";

import { getBlockTypeOptions } from "../Canvas.jsx";
import "../ChatUtilities.jsx";
import { MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";

import { Dropdown } from "../components/ui/Dropdown.jsx";

import { EditorMenuPanel } from "../components/menus/EditorMenuPanel.jsx";
import { TinyChevronDown } from "../components/icons/TinyChevronDown.jsx";
import {
  BlockTypeOptionButton,
  BlockTypeSymbol,
  TextStyleMenuButton,
} from "./BlockTypeOnSelectElements.jsx";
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
          <TextStyleMenuButton
            disabled={disabled}
            aria-label={i18n._({
              id: "_fn1Fe" /* Text style */,
            })}
            data-tooltip-id={open ? undefined : "global"}
            data-tooltip-content={`${i18n._({
              id: "_fn1Fe" /* Text style */,
            })}: ${found.label}`}
          >
            <BlockTypeSymbol>{found.symbol}</BlockTypeSymbol>
            <TinyChevronDown />
          </TextStyleMenuButton>
          <EditorMenuPanel
            modal={false}
            portal={true}
            anchor="bottom start"
            width="44"
          >
            {blockTypeOptions.map((blockTypeOption) => (
              <MenuItem key={blockTypeOption.type}>
                <BlockTypeOptionButton
                  type="button"
                  onClick={() => onSelect(blockTypeOption.type)}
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
                </BlockTypeOptionButton>
              </MenuItem>
            ))}
          </EditorMenuPanel>
        </>
      )}
    </Dropdown>
  );
}
