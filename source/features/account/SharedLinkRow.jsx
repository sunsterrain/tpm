import { SelectableTableRow } from "./ui/SelectableTableRow.jsx";
import { DividedTableBody } from "./ui/DividedTableBody.jsx";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { GrayTableCell } from "../../shared/ui/common/GrayTableCell.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { MutedTableCell } from "./ui/MutedTableCell.jsx";
import { NarrowTableCell } from "../../shared/ui/common/NarrowTableCell.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SharedLinkOpenButton } from "./SharedLinksElements.jsx";
import { getSharedResourceURL } from "../backup/dataTypes.ts";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

export function SharedLinkRow({
  links,
  selectedIDs,
  toggleSelected,
  shareType,
  deletingItemID,
  setDeletingItemID,
  deleteSharedLinks,
}) {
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
