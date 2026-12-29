import { Menu } from "@headlessui/react";
import { tooltip } from "../../../shared/ui/tooltip.ts";

import { MenuTrigger } from "../../../shared/ui/MenuTrigger.tsx";
import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";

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
    <div className="flex items-center gap-2">
      <Menu as="div" className="relative">
        <MenuTrigger
          data-element-id="chat-select-mode-bulk-menu-button"
          as={ThemedButton}
          theme="slate"
          className={`truncate ${selectedCount === 0 ? "cursor-not-allowed" : ""} ${selectedCount === 0 ? "opacity-50" : ""}`}
          disabled={selectedCount === 0}
        >
          <span className="hidden sm:inline">
            <Trans id="Bulk actions" />
          </span>
          <MobileOnlyText>
            <Trans id="Bulk" />
          </MobileOnlyText>
          <ChevronDownIcon className="w-4 h-4" />
        </MenuTrigger>
        <PopTransition>
          <SelectionMenuPanel
            data-element-id="chat-select-mode-bulk-menu"
            anchor="top end"
            className="w-48"
          >
            <SelectionMenuItem
              icon={EyeIcon}
              data-element-id="chat-select-mode-include-menu-item"
              onClick={onIncludeInContext}
              {...tooltip(
                i18n._(
                  "Include selected messages in the conversation context so the AI can see them in future responses",
                ),
                { place: inlineStartPlace },
              )}
            >
              <Trans id="Include in context" />
            </SelectionMenuItem>
            <SelectionMenuItem
              icon={EyeOffIcon}
              data-element-id="chat-select-mode-exclude-menu-item"
              onClick={onExcludeFromContext}
              {...tooltip(
                i18n._(
                  "Exclude selected messages from the conversation context so the AI won't see them in future responses",
                ),
                { place: inlineStartPlace },
              )}
            >
              <Trans id="Exclude from context" />
            </SelectionMenuItem>
            <div className={""}>
              <ConfirmationButton
                data-element-id="chat-select-mode-delete-menu-item"
                onConfirmed={onDelete}
                className="flex items-center px-2 py-2 text-red-600 dark:text-red-400 rounded-md gap-2 w-full text-sm group hover:bg-red-500/20 dark:hover:bg-red-500/20"
                confirmText={() => (
                  <span className="font-semibold">
                    <Trans id="Sure?" />
                  </span>
                )}
              >
                <TrashIcon className="w-4 h-4" />
                <Trans id="Delete" />
              </ConfirmationButton>
            </div>
          </SelectionMenuPanel>
        </PopTransition>
      </Menu>
      <ThemedButton
        data-element-id="chat-select-mode-exit-button"
        onClick={onExit}
        theme="transparent"
        className="truncate"
      >
        <CloseIcon className="w-4 h-4" />
        <Trans id="Exit" />
      </ThemedButton>
    </div>
  );
}
