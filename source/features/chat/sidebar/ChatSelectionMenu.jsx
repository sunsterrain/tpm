import { Row } from "../../../shared/ui/Row.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { Trans } from "@lingui/react";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { SelectionMenuPanel } from "../ui/SelectionMenuPanel.jsx";
import { MenuItem } from "@headlessui/react";
import { CompactMenuButton } from "../ui/CompactMenuButton.jsx";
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
            <MenuItem>
              {({ focus }) => (
                <CompactMenuButton
                  data-element-id="chat-select-mode-select-all-menu-item"
                  onClick={onSelectAll}
                  gap="2"
                  variant={focus ? "highlighted" : undefined}
                  tone={focus ? undefined : "strong"}
                >
                  <CheckIcon className="w-4 h-4" />
                  <Trans id="wgNoIs" /* Select all */ />
                </CompactMenuButton>
              )}
            </MenuItem>
            <MenuItem>
              {({ focus }) => (
                <CompactMenuButton
                  data-element-id="chat-select-mode-deselect-all-menu-item"
                  onClick={onDeselectAll}
                  gap="2"
                  variant={focus ? "highlighted" : undefined}
                  tone={focus ? undefined : "strong"}
                >
                  <CloseIcon className="w-4 h-4" />
                  <Trans id="U-R4tW" /* Deselect all */ />
                </CompactMenuButton>
              )}
            </MenuItem>
            <MenuItem>
              {({ focus }) => (
                <CompactMenuButton
                  data-element-id="chat-select-mode-invert-menu-item"
                  onClick={onInvertSelections}
                  gap="2"
                  variant={focus ? "highlighted" : undefined}
                  tone={focus ? undefined : "strong"}
                >
                  <ShuffleIcon className="w-4 h-4" />
                  <Trans id="IikikE" /* Invert selections */ />
                </CompactMenuButton>
              )}
            </MenuItem>
          </SelectionMenuPanel>
        </PopTransition>
      </Dropdown>
    </Row>
  );
}
