import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { getBlockTypeOptions } from "./canvasHelpers.ts";
import { Menu, MenuItem } from "@headlessui/react";
import { i18n } from "@lingui/core";
import { EditorMenuPanel } from "./ui/EditorMenuPanel.tsx";
import { TinyChevronDown } from "./ui/TinyChevronDown.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";
import { MenuTrigger, type MenuTriggerProps } from "../../shared/ui/MenuTrigger.tsx";

function TextStyleMenuButton(props: MenuTriggerProps) {
  return (
    <MenuTrigger
      className="focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 flex items-center text-gray-900 dark:text-white rounded-lg gap-1 disabled:opacity-50 h-7 px-1.5 enabled:hover:bg-gray-200 enabled:hover:dark:bg-zinc-700 data-[open]:bg-gray-200 dark:data-[open]:bg-zinc-700"
      {...props}
    />
  );
}

function BlockTypeOptionButton(props: ButtonProps) {
  return (
    <Button
      {...props}
      className={joinClassNames(
        "rounded flex items-center justify-between w-full px-2 text-start data-[focus]:bg-gray-100 dark:data-[focus]:bg-gray-700 gap-3 py-1.5",
        props.className,
      )}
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
    <Menu as="div" className="relative flex shrink-0">
      {({ open }) => (
        <>
          <TextStyleMenuButton
            disabled={disabled}
            aria-label={i18n._("Text style")}
            data-tooltip-id={open ? undefined : "global"}
            data-tooltip-content={`${i18n._("Text style")}: ${selectedBlockType.label}`}
          >
            <span className="w-5 text-center text-sm font-medium">{selectedBlockType.symbol}</span>
            <TinyChevronDown />
          </TextStyleMenuButton>
          <EditorMenuPanel modal={false} portal={true} anchor="bottom start" className="w-44">
            {blockTypeOptions.map((blockTypeOption) => (
              <MenuItem key={blockTypeOption.type}>
                <BlockTypeOptionButton
                  type="button"
                  onClick={() => onSelect(blockTypeOption.type)}
                  className={`${selectedBlockType.type === blockTypeOption.type ? "bg-gray-100 dark:bg-gray-700" : ""}`}
                >
                  <span className={blockTypeOption.preview}>{blockTypeOption.label}</span>
                  {selectedBlockType.type === blockTypeOption.type ? (
                    <CheckIcon className="w-3.5 h-3.5 shrink-0" />
                  ) : null}
                </BlockTypeOptionButton>
              </MenuItem>
            ))}
          </EditorMenuPanel>
        </>
      )}
    </Menu>
  );
}
