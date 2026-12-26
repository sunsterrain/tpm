import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { RelativePaddedCell } from "../../../shared/ui/common/RelativePaddedCell.jsx";
import { TableRowCheckbox } from "../ui/TableRowCheckbox.jsx";
import { GrayTableCell } from "../../../shared/ui/common/GrayTableCell.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { NarrowTableCell } from "../../../shared/ui/common/NarrowTableCell.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { ManageSharedLinksItemOpenLink } from "./ManageSharedLinksElements.jsx";
import { getSharedResourceURL } from "../../backup/dataTypes.js";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { LoadingOverlay } from "../../../shared/ui/layout/LoadingOverlay.jsx";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";

export function ManageSharedLinkRow({
  links,
  selectedIDs,
  toggleSelected,
  shareType,
  deletingItemID,
  setDeletingItemID,
  deleteSharedLinks,
}) {
  return (
    <tbody className="divide-y divide-gray-200 dark:divide-gray-800">
      {links.map((item) => (
        <tr
          data-element-id="manage-shared-links-item"
          data-element-key={item.id}
          className={joinClassNames(
            "cursor-pointer",
            selectedIDs[item.id]
              ? "bg-blue-50 dark:bg-gray-900"
              : "hover:bg-gray-50 dark:hover:bg-zinc-900",
          )}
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
        </tr>
      ))}
    </tbody>
  );
}
