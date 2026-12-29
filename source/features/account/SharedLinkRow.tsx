import { SelectableTableRow } from "./ui/SelectableTableRow.tsx";
import { DividedTableBody } from "./ui/DividedTableBody.tsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.tsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.tsx";
import { GrayTableCell } from "../../shared/ui/common/GrayTableCell.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { MutedTableCell } from "./ui/MutedTableCell.tsx";
import { NarrowTableCell } from "../../shared/ui/common/NarrowTableCell.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SharedLinkOpenButton } from "./SharedLinksElements.tsx";
import { getSharedResourceURL } from "../backup/dataTypes.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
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
              centered
              checked={selectedIDs[item.id]}
              onChange={(event) => {
                event.stopPropagation();
                toggleSelected(item.id);
              }}
            />
          </RelativePaddedCell>
          <GrayTableCell>
            <Paragraph scale="sm" tone="strong">
              {item.title}
            </Paragraph>
          </GrayTableCell>
          <MutedTableCell>{new Date(item.createdAt).toLocaleString()}</MutedTableCell>
          <NarrowTableCell>
            <Row justify="end" spaceX="4">
              <div>
                <SharedLinkOpenButton
                  data-element-id="shared-links-item-open-link"
                  href={getSharedResourceURL(shareType, item)}
                  target="_blank"
                  onClick={(event) => event.stopPropagation()}
                >
                  <Trans id="LuXP9q" /* Access */ />
                </SharedLinkOpenButton>
              </div>
              <Stack position="relative">
                {deletingItemID === item.id && (
                  <LoadingOverlay>
                    <LoadingSpinner />
                  </LoadingOverlay>
                )}
                <ConfirmationButton
                  data-element-id="shared-links-item-delete-button"
                  variant="linkStrong"
                  tone="danger"
                  opacity={deletingItemID === item.id ? "none" : undefined}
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
        </SelectableTableRow>
      ))}
    </DividedTableBody>
  );
}
