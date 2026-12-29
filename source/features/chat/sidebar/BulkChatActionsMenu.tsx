import { tooltip } from "../../../shared/ui/tooltip.ts";
import { Row } from "../../../shared/ui/Row.tsx";
import { Dropdown } from "../../../shared/ui/Dropdown.tsx";
import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { MobileOnlyText } from "../../../shared/ui/common/MobileOnlyText.tsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import { PopTransition } from "../../../shared/ui/PopTransition.tsx";
import { SelectionMenuPanel } from "../ui/SelectionMenuPanel.tsx";
import { SelectionMenuItem } from "../ui/SelectionMenuItem.tsx";
import { i18n } from "@lingui/core";
import { EyeIcon } from "../../../shared/icons/EyeIcon.tsx";
import { EyeOffIcon } from "../../../shared/icons/EyeOffIcon.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";
import { TrashIcon } from "../../../shared/icons/TrashIcon.tsx";
import { CloseIcon } from "../../../shared/icons/CloseIcon.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface BulkChatActionsMenuProps {
  selectedCount: number;
  onIncludeInContext: MouseEventHandler<HTMLButtonElement>;
  inlineStartPlace: string;
  onExcludeFromContext: MouseEventHandler<HTMLButtonElement>;
  onDelete: (event?: any) => void;
  onExit: (event: MouseEvent<any>) => void;
}

export function BulkChatActionsMenu({
  selectedCount,
  onIncludeInContext,
  inlineStartPlace,
  onExcludeFromContext,
  onDelete,
  onExit,
}: BulkChatActionsMenuProps) {
  return (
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
          <ChevronDownIcon size="4" />
        </MenuTrigger>
        <PopTransition>
          <SelectionMenuPanel
            data-element-id="chat-select-mode-bulk-menu"
            anchor="top end"
            width="48"
          >
            <SelectionMenuItem
              icon={EyeIcon}
              data-element-id="chat-select-mode-include-menu-item"
              onClick={onIncludeInContext}
              {...tooltip(
                i18n._({
                  id: "Pp3b0e" /* Include selected messages in the conversation context so the AI can see them in future res... */,
                }),
                { place: inlineStartPlace },
              )}
            >
              <Trans id="8W_ZNi" /* Include in context */ />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={EyeOffIcon}
              data-element-id="chat-select-mode-exclude-menu-item"
              onClick={onExcludeFromContext}
              {...tooltip(
                i18n._({
                  id: "9vsDNo" /* Exclude selected messages from the conversation context so the AI won't see them in future... */,
                }),
                { place: inlineStartPlace },
              )}
            >
              <Trans id="9q4vMl" /* Exclude from context */ />
            </SelectionMenuItem>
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
                <TrashIcon size="4" />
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
        <CloseIcon size="4" />
        <Trans id="ydzS9x" /* Exit */ />
      </ThemedButton>
    </Row>
  );
}
