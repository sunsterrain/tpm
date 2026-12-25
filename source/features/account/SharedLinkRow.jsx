import { DividedTableBody } from "./ui/DividedTableBody.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { RelativePaddedCell } from "../../shared/ui/common/RelativePaddedCell.jsx";
import { CheckboxField } from "../../shared/ui/fields/CheckboxField.jsx";
import { GrayTableCell } from "../../shared/ui/common/GrayTableCell.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { MutedTableCell } from "./ui/MutedTableCell.jsx";
import { NarrowTableCell } from "../../shared/ui/common/NarrowTableCell.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SharedLinkOpenButton } from "./SharedLinksElements.jsx";
import { getSharedResourceURL } from "../backup/dataTypes.js";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { LoadingOverlay } from "../../shared/ui/layout/LoadingOverlay.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

export function SharedLinkRow({
  sortedItems,
  selectedIDs,
  toggleSelected,
  chat,
  deletingItemID,
  setDeletingItemID,
  deleteSharedLinks,
}) {
  return (
    <DividedTableBody>
      {sortedItems.map((item) => (
        <tr
          data-element-id="shared-links-item"
          data-element-key={item.id}
          className={joinClassNames(
            "transition-all cursor-pointer",
            selectedIDs[item.id]
              ? "bg-slate-900/10 dark:bg-white/10"
              : "hover:bg-slate-900/5 dark:hover:bg-white/5",
          )}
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
                  href={getSharedResourceURL(chat, item)}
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
        </tr>
      ))}
    </DividedTableBody>
  );
}
