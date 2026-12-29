import type { ComponentProps } from "react";

import { RelativePaddedCell } from "../../../shared/ui/common/RelativePaddedCell.tsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.tsx";
import { GrayTableCell } from "../../../shared/ui/common/GrayTableCell.tsx";

import { NarrowTableCell } from "../../../shared/ui/common/NarrowTableCell.tsx";

import { getSharedResourceURL } from "../../backup/dataTypes.ts";
import { Trans } from "@lingui/react";

import { LoadingOverlay } from "../../../shared/ui/layout/LoadingOverlay.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";

function SharedLinkRowFrame({
  selected,
  ...props
}: Omit<ComponentProps<"tr">, "selected"> & { selected: boolean }) {
  return (
    <tr
      className={`cursor-pointer ${selected ? "bg-blue-50 dark:bg-gray-900" : "hover:bg-gray-50 dark:hover:bg-zinc-900"}`}
      {...props}
    />
  );
}

interface ManageSharedLinkRowProps {
  links: any[];
  selectedIDs: Record<string, any>;
  toggleSelected: (value: string) => void;
  shareType: string | boolean;
  deletingItemID: string | null;
  setDeletingItemID: (id: null) => void;
  deleteSharedLinks: (value: { ids: any[] }) => void;
}

export function ManageSharedLinkRow({
  links,
  selectedIDs,
  toggleSelected,
  shareType,
  deletingItemID,
  setDeletingItemID,
  deleteSharedLinks,
}: ManageSharedLinkRowProps) {
  return (
    <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
      {links.map((item) => (
        <SharedLinkRowFrame
          data-element-id="manage-shared-links-item"
          data-element-key={item.id}
          selected={selectedIDs[item.id]}
          onClick={() => toggleSelected(item.id)}
          key={item.id}
        >
          <RelativePaddedCell>
            <TableRowCheckbox
              data-element-id="manage-shared-links-item-checkbox"
              type="checkbox"
              checked={selectedIDs[item.id]}
              onChange={(event) => {
                event.stopPropagation();
                toggleSelected(item.id);
              }}
            />
          </RelativePaddedCell>
          <GrayTableCell>
            <p className="text-gray-900 dark:text-white font-medium">{item.title}</p>
          </GrayTableCell>
          <GrayTableCell className="whitespace-nowrap">
            {new Date(item.createdAt).toLocaleString()}
          </GrayTableCell>
          <NarrowTableCell>
            <div className="flex items-center justify-end space-x-4">
              <div>
                <a
                  className="flex items-center text-blue-500 font-semibold gap-1 justify-center hover:underline"
                  data-element-id="manage-shared-links-item-open-link"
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
                  data-element-id="manage-shared-links-item-delete-button"
                  variant="linkStrong"
                  className={`text-red-500 min-w-[44px] ${deletingItemID === item.id ? "opacity-0" : ""}`}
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
        </SharedLinkRowFrame>
      ))}
    </tbody>
  );
}
