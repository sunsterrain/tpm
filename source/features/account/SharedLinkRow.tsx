import { SelectableTableRow } from "./ui/SelectableTableRow.tsx";
import { DividedTableBody } from "./ui/DividedTableBody.tsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { GrayTableCell } from "../../shared/ui/common/GrayTableCell.tsx";

import { MutedTableCell } from "./ui/MutedTableCell.tsx";
import { NarrowTableCell } from "../../shared/ui/common/NarrowTableCell.tsx";

import { getSharedResourceURL } from "../backup/dataTypes.ts";
import { Trans } from "@lingui/react";

import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";

interface SharedLinkRowProps {
  links: any[];
  selectedIDs: Record<string, any>;
  toggleSelected: (value: string) => void;
  shareType: string | boolean;
  deletingItemID: string | null;
  setDeletingItemID: (id: null) => void;
  deleteSharedLinks: (value: { ids: any[] }) => void;
}

export function SharedLinkRow({
  links,
  selectedIDs,
  toggleSelected,
  shareType,
  deletingItemID,
  setDeletingItemID,
  deleteSharedLinks,
}: SharedLinkRowProps) {
  return (
    <DividedTableBody>
      {links.map((item) => (
        <SelectableTableRow
          data-element-id="shared-links-item"
          data-element-key={item.id}
          selected={selectedIDs[item.id]}
          onClick={() => toggleSelected(item.id)}
          key={item.id}
        >
          <RelativePaddedCell>
            <CheckboxField
              data-element-id="shared-links-item-checkbox"
              type="checkbox"
              className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2"
              checked={selectedIDs[item.id]}
              onChange={(event) => {
                event.stopPropagation();
                toggleSelected(item.id);
              }}
            />
          </RelativePaddedCell>
          <GrayTableCell>
            <p className="text-sm text-slate-900 dark:text-white">{item.title}</p>
          </GrayTableCell>
          <MutedTableCell>{new Date(item.createdAt).toLocaleString()}</MutedTableCell>
          <NarrowTableCell>
            <div className="flex items-center justify-end space-x-4">
              <div>
                <a
                  className="dark:text-blue-400 hover:underline text-blue-600 font-semibold disabled:pointer-events-none disabled:text-gray-400"
                  data-element-id="shared-links-item-open-link"
                  href={getSharedResourceURL(shareType, item)}
                  target="_blank"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Trans id="Access" />
                </a>
              </div>
              <div className="relative">
                {deletingItemID === item.id && (
                  <LoadingOverlay>
                    <LoadingSpinner />
                  </LoadingOverlay>
                )}
                <ConfirmationButton
                  data-element-id="shared-links-item-delete-button"
                  variant="linkStrong"
                  className={`text-red-600 dark:text-red-400 ${deletingItemID === item.id ? "opacity-0" : ""}`}
                  onConfirmed={async () => {
                    setDeletingItemID(item.id);
                    await deleteSharedLinks({
                      ids: [item.id],
                    });
                    setDeletingItemID(null);
                  }}
                >
                  <Trans id="Delete" />
                </ConfirmationButton>
              </div>
            </div>
          </NarrowTableCell>
        </SelectableTableRow>
      ))}
    </DividedTableBody>
  );
}
