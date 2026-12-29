import { Box } from "../../../shared/ui/Box.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import { RelativePaddedCell } from "../../../shared/ui/common/RelativePaddedCell.tsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.tsx";
import { GrayTableCell } from "../../../shared/ui/common/GrayTableCell.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { NarrowTableCell } from "../../../shared/ui/common/NarrowTableCell.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { ManageSharedLinksItemOpenLink } from "./ManageSharedLinksElements.tsx";
import { getSharedResourceURL } from "../../backup/dataTypes.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { LoadingOverlay } from "../../../shared/ui/layout/LoadingOverlay.tsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.tsx";

function SharedLinkRowFrame({
  selected,
  ...props
}: Omit<StackProps, "selected"> & { selected: boolean }) {
  return (
    <Box
      as="tr"
      cursor="pointer"
      className={
        selected ? "bg-blue-50 dark:bg-gray-900" : "hover:bg-gray-50 dark:hover:bg-zinc-900"
      }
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
            <Paragraph tone="grayStrong" weight="medium">
              {item.title}
            </Paragraph>
          </GrayTableCell>
          <GrayTableCell nowrap>{new Date(item.createdAt).toLocaleString()}</GrayTableCell>
          <NarrowTableCell>
            <Row justify="end" spaceX="4">
              <div>
                <ManageSharedLinksItemOpenLink
                  data-element-id="manage-shared-links-item-open-link"
                  href={getSharedResourceURL(shareType, item)}
                  target="_blank"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Trans id="LuXP9q" /* Access */ />
                </ManageSharedLinksItemOpenLink>
              </div>
              <Stack position="relative">
                {deletingItemID === item.id && (
                  <LoadingOverlay>
                    <LoadingSpinner />
                  </LoadingOverlay>
                )}
                <ConfirmationButton
                  data-element-id="manage-shared-links-item-delete-button"
                  variant="linkStrong"
                  tone="error"
                  opacity={deletingItemID === item.id ? "none" : undefined}
                  className="min-w-[44px]"
                  onConfirmed={async () => {
                    setDeletingItemID(item.id);
                    await deleteSharedLinks({
                      ids: [item.id],
                    });
                    setDeletingItemID(null);
                  }}
                >
                  <Trans id="cnGeoo" /* Delete */ />
                </ConfirmationButton>
              </Stack>
            </Row>
          </NarrowTableCell>
        </SharedLinkRowFrame>
      ))}
    </tbody>
  );
}
