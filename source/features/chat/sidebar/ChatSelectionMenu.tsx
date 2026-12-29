import { Row } from "../../../shared/ui/Row.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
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
    <Row gap="2">
      <Dropdown position="relative">
        <MenuTrigger
          data-element-id="chat-select-mode-selection-menu-button"
          as={ThemedButton}
          theme="transparent"
          truncate
        >
          <Trans
            id="6XtCKk"
            /* {selectedCount} selected */ values={{
              selectedCount,
            }}
          />
          <ChevronDownIcon size="4" />
        </MenuTrigger>
        <PopTransition>
          <SelectionMenuPanel
            data-element-id="chat-select-mode-selection-menu"
            anchor="top start"
            width="48"
          >
            <SelectionMenuItem
              icon={CheckIcon}
              data-element-id="chat-select-mode-select-all-menu-item"
              onClick={onSelectAll}
            >
              <Trans id="wgNoIs" /* Select all */ />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={CloseIcon}
              data-element-id="chat-select-mode-deselect-all-menu-item"
              onClick={onDeselectAll}
            >
              <Trans id="U-R4tW" /* Deselect all */ />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={ShuffleIcon}
              data-element-id="chat-select-mode-invert-menu-item"
              onClick={onInvertSelections}
            >
              <Trans id="IikikE" /* Invert selections */ />
            </SelectionMenuItem>
          </SelectionMenuPanel>
        </PopTransition>
      </Dropdown>
    </Row>
  );
}
