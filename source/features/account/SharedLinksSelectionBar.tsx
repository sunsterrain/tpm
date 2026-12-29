import { tooltip } from "../../shared/ui/tooltip.ts";

import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ChipIconButton } from "./ui/ChipIconButton.tsx";
import { CompactCloseIcon } from "./ui/CompactCloseIcon.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { TrailingMutedText } from "./ui/TrailingMutedText.tsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.tsx";

interface SharedLinksSelectionBarProps {
  selectedCount: number;
  isLoading: boolean;
  sortedLinksCount: number;
  selectAll: (checked: boolean) => void;
  deleteSharedLinks: (value: { isDeleteAll: boolean }) => void;
  isUpdating: boolean;
  deletingItemID: string | null;
}

export function SharedLinksSelectionBar({
  selectedCount,
  isLoading,
  sortedLinksCount,
  selectAll,
  deleteSharedLinks,
  isUpdating,
  deletingItemID,
}: SharedLinksSelectionBarProps) {
  return (
    <div
      className={`flex justify-between items-center gap-4 rounded-xl bg-slate-50 dark:bg-white/5 ${selectedCount > 0 ? "px-4" : ""} ${selectedCount > 0 ? "py-2" : ""} ${selectedCount > 0 ? "" : "p-4"}`}
    >
      <div className="flex items-center gap-1 text-slate-600 dark:text-slate-300">
        <span className="font-semibold">
          <Trans id="Total:" />
        </span>{" "}
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <span>
            <Trans
              id="{sortedLinksCount, plural, one {# item} other {# items}}"
              values={{
                sortedLinksCount,
              }}
            />
          </span>
        )}
      </div>
      {selectedCount > 0 ? (
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 text-slate-600 dark:text-slate-300">
            <ChipIconButton
              data-element-id="shared-links-clear-selection-button"
              onClick={() => selectAll(false)}
            >
              <CompactCloseIcon />
            </ChipIconButton>
            <span>
              {selectedCount} <Trans id="selected" />
            </span>
          </div>
          <ConfirmationButton
            data-element-id="shared-links-delete-selected-button"
            variant="red"
            className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-200 inline-flex items-center justify-center px-3 py-2 rounded-lg font-medium gap-1.5 transition-colors text-sm text-center whitespace-nowrap relative overflow-hidden focus-visible:outline-offset-2"
            onConfirmed={() => {
              deleteSharedLinks({
                isDeleteAll: true,
              });
            }}
            disabled={selectedCount === 0 || isUpdating}
            confirmText={() => (
              <span
                {...tooltip(CoreI18n._("Click again to confirm"))}
                className="text-white font-medium px-2.5"
              >
                <Trans id="Sure?" />
              </span>
            )}
          >
            {isUpdating && !deletingItemID ? (
              <TrailingMutedText>
                <LoadingSpinner />
              </TrailingMutedText>
            ) : (
              <SmallTrashIcon />
            )}
            <Trans id="Delete" />
          </ConfirmationButton>
        </div>
      ) : null}
    </div>
  );
}
