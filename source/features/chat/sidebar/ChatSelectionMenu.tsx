import { Menu } from "@headlessui/react";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { SelectionMenuPanel } from "../ui/SelectionMenuPanel.tsx";
import { SelectionMenuItem } from "../ui/SelectionMenuItem.tsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.tsx";
import type { MouseEventHandler } from "react";

interface ChatSelectionMenuProps {
  selectedCount: number;
  onSelectAll: MouseEventHandler<HTMLButtonElement>;
  onDeselectAll: MouseEventHandler<HTMLButtonElement>;
  onInvertSelections: MouseEventHandler<HTMLButtonElement>;
}

export function ChatSelectionMenu({
  selectedCount,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
}: ChatSelectionMenuProps) {
  return (
    <div className="flex items-center gap-2">
      <Menu as="div" className="relative">
        <MenuTrigger
          data-element-id="chat-select-mode-selection-menu-button"
          as={ThemedButton}
          theme="transparent"
          className="truncate"
        >
          <Trans
            id="{selectedCount, plural, one {# selected} other {# selected}}"
            values={{
              selectedCount,
            }}
          />
          <ChevronDownIcon className="w-4 h-4" />
        </MenuTrigger>
        <PopTransition>
          <SelectionMenuPanel
            data-element-id="chat-select-mode-selection-menu"
            anchor="top start"
            className="w-48"
          >
            <SelectionMenuItem
              icon={CheckIcon}
              data-element-id="chat-select-mode-select-all-menu-item"
              onClick={onSelectAll}
            >
              <Trans id="Select all" />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={CloseIcon}
              data-element-id="chat-select-mode-deselect-all-menu-item"
              onClick={onDeselectAll}
            >
              <Trans id="Deselect all" />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={ShuffleIcon}
              data-element-id="chat-select-mode-invert-menu-item"
              onClick={onInvertSelections}
            >
              <Trans id="Invert selections" />
            </SelectionMenuItem>
          </SelectionMenuPanel>
        </PopTransition>
      </Menu>
    </div>
  );
}
