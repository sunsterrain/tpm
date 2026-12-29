import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";

import { SmallCloseIcon } from "../../../shared/icons/libraryIcons.ts";

import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";

interface ManageSharedLinksSelectionBarProps {
  selectedCount: number;
  isLoading: boolean;
  links: any[];
  selectAll: (checked: boolean) => void;
  isUpdating: boolean;
  deletingItemID: string | null;
  deleteSharedLinks: (changes: Record<string, any>) => void;
  selectedIDs: Record<string, any>;
}

export function ManageSharedLinksSelectionBar({
  selectedCount,
  isLoading,
  links,
  selectAll,
  isUpdating,
  deletingItemID,
  deleteSharedLinks,
  selectedIDs,
}: ManageSharedLinksSelectionBarProps) {
  return (
    <div className="flex justify-between items-center">
      <div className="flex items-center relative">
        <div
          className={`flex items-center absolute h-full top-0 start-0 ${selectedCount > 0 ? "-z-10" : ""} ${selectedCount > 0 ? "opacity-0" : ""}`}
        >
          <div className="flex items-center space-x-1">
            <span className="font-semibold">
              <Trans id="Total:" />
            </span>{" "}
            {isLoading ? <LoadingSpinner /> : <span>{links.length}</span>}
          </div>
        </div>
        <div
          className={`flex items-center rounded-full text-sm px-2 py-1.5 bg-gray-100 dark:bg-zinc-700 ${selectedCount > 0 ? "opacity-1" : "opacity-0"} ${!(selectedCount > 0) ? "pointer-events-none" : ""}`}
        >
          <div
            className="rounded-full cursor-pointer me-1 hover:bg-gray-200 dark:hover:bg-zinc-600"
            data-element-id="manage-shared-links-clear-selection-button"
            onClick={() => selectAll(false)}
          >
            <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
          </div>
          <p className="text-gray-500 dark:text-zinc-100">
            <Trans
              id="<0>{totalSelected}</0> selected"
              values={{
                totalSelected: selectedCount,
              }}
              components={{
                0: <b />,
              }}
            />
            :
          </p>
          {isUpdating && !deletingItemID ? (
            <div className="mx-4 text-gray-500 font-semibold">
              <LoadingSpinner />
            </div>
          ) : (
            <ConfirmationButton
              data-element-id="manage-shared-links-delete-selected-button"
              variant="linkStrong"
              className="text-red-500 mx-2"
              onConfirmed={() => {
                deleteSharedLinks({
                  ids: Object.keys(selectedIDs).filter((item) => selectedIDs[item]),
                });
              }}
            >
              <Trans id="Delete" />
            </ConfirmationButton>
          )}
        </div>
      </div>
      <div className="flex justify-between items-center">
        <ConfirmationButton
          data-element-id="manage-shared-links-delete-all-button"
          variant="linkStrong"
          className="text-red-500 mx-2"
          onConfirmed={() => {
            deleteSharedLinks({
              isDeleteAll: true,
            });
          }}
        >
          <Trans id="Delete All" />
        </ConfirmationButton>
      </div>
    </div>
  );
}
