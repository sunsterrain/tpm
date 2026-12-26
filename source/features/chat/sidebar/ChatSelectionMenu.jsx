import { Row } from "../../../shared/ui/Row.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { SelectionMenuPanel } from "../ui/SelectionMenuPanel.jsx";
import { SelectionMenuItem } from "../ui/SelectionMenuItem.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.jsx";

export function ChatSelectionMenu({
  selectedCount,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
}) {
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
          <ChevronDownIcon className="w-4 h-4" />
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
