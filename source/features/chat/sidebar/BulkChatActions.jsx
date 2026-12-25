import { TrashIcon } from "../../../shared/icons/TrashIcon.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";
import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.jsx";
import { EyeIcon } from "../../../shared/icons/EyeIcon.jsx";
import { ShuffleIcon } from "../../../shared/icons/ShuffleIcon.jsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.jsx";
import { CheckIcon } from "../../../shared/icons/CheckIcon.jsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.jsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.jsx";
import { useTextDirection } from "../../../i18n/useTextDirection.js";
import { MenuItem } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Row } from "../../../shared/ui/Row.jsx";
import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { MobileOnlyText } from "../../../shared/ui/common/MobileOnlyText.jsx";
import { Dropdown } from "../../../shared/ui/Dropdown.jsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.jsx";
import { PopTransition } from "../../../shared/ui/PopTransition.jsx";
import { CompactMenuButton } from "../../../shared/ui/buttons/CompactMenuButton.jsx";
import { FloatingColumnFooter } from "../../../shared/ui/layout/FloatingColumnFooter.jsx";
import { SelectionMenuPanel } from "../../../shared/ui/menus/SelectionMenuPanel.jsx";
import { BulkSelectionPanel } from "./BulkSelectionPanel.jsx";

export function BulkChatActions({
  selectedCount,
  contentWidth,
  onSelectAll,
  onDeselectAll,
  onInvertSelections,
  onIncludeInContext,
  onExcludeFromContext,
  onDelete,
  onExit,
}) {
  const { inlineStartPlace } = useTextDirection();
  return (
    <FloatingColumnFooter>
      <BulkSelectionPanel
        style={{
          maxWidth: contentWidth,
        }}
      >
        <SplitRow gap="4" pb="4">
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
          <Row gap="2">
            <Dropdown position="relative">
              <MenuTrigger
                data-element-id="chat-select-mode-bulk-menu-button"
                as={ThemedButton}
                theme="slate"
                truncate
                cursor={selectedCount === 0 ? "notAllowed" : undefined}
                opacity={selectedCount === 0 ? "half" : undefined}
                disabled={selectedCount === 0}
              >
                <Text hidden from="smallInline">
                  <Trans id="PwAfFX" /* Bulk actions */ />
                </Text>
                <MobileOnlyText>
                  <Trans id="r1LXoG" /* Bulk */ />
                </MobileOnlyText>
                <ChevronDownIcon className="w-4 h-4" />
              </MenuTrigger>
              <PopTransition>
                <SelectionMenuPanel
                  data-element-id="chat-select-mode-bulk-menu"
                  anchor="top end"
                  width="48"
                >
                  <MenuItem>
                    {({ focus }) => (
                      <CompactMenuButton
                        data-element-id="chat-select-mode-include-menu-item"
                        onClick={onIncludeInContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "Pp3b0e" /* Include selected messages in the conversation context so the AI can see them in future res... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        gap="2"
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <EyeIcon className="w-4 h-4" />
                        <Trans id="8W_ZNi" /* Include in context */ />
                      </CompactMenuButton>
                    )}
                  </MenuItem>
                  <MenuItem>
                    {({ focus }) => (
                      <CompactMenuButton
                        data-element-id="chat-select-mode-exclude-menu-item"
                        onClick={onExcludeFromContext}
                        data-tooltip-id="global"
                        data-tooltip-content={i18n._({
                          id: "9vsDNo" /* Exclude selected messages from the conversation context so the AI won't see them in future... */,
                        })}
                        data-tooltip-place={inlineStartPlace}
                        gap="2"
                        variant={focus ? "highlighted" : undefined}
                        tone={focus ? undefined : "strong"}
                      >
                        <EyeOffIcon className="w-4 h-4" />
                        <Trans id="9q4vMl" /* Exclude from context */ />
                      </CompactMenuButton>
                    )}
                  </MenuItem>
                  <div className={""}>
                    <ConfirmationButton
                      data-element-id="chat-select-mode-delete-menu-item"
                      onConfirmed={onDelete}
                      layout="row"
                      padding="slim"
                      tone="danger"
                      rounded="md"
                      gap="2"
                      fullWidth
                      scale="sm"
                      group
                      className="hover:bg-red-500/20 dark:hover:bg-red-500/20"
                      confirmText={() => (
                        <Text weight="semibold">
                          <Trans id="Aqw8Kb" /* Sure? */ />
                        </Text>
                      )}
                    >
                      <TrashIcon className="w-4 h-4" />
                      <Trans id="cnGeoo" /* Delete */ />
                    </ConfirmationButton>
                  </div>
                </SelectionMenuPanel>
              </PopTransition>
            </Dropdown>
            <ThemedButton
              data-element-id="chat-select-mode-exit-button"
              onClick={onExit}
              theme="transparent"
              truncate
            >
              <CloseIcon className="w-4 h-4" />
              <Trans id="ydzS9x" /* Exit */ />
            </ThemedButton>
          </Row>
        </SplitRow>
      </BulkSelectionPanel>
    </FloatingColumnFooter>
  );
}
