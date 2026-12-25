import { SplitRow } from "../../../shared/ui/SplitRow.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.jsx";
import {
  SelectedLinksRow,
  ManageSharedLinksClearSelectionButton,
} from "./ManageSharedLinksElements.jsx";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";
import { SmallCloseIcon } from "../../../shared/icons/SmallCloseIcon.jsx";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { ConfirmationButton } from "../../../shared/ui/ConfirmationButton.jsx";

export function ManageSharedLinksSelectionBar({
  selectedCount,
  isDisabled,
  items,
  updateRecord,
  isBusy,
  deletingItemID,
  deleteSharedLinks,
  selectedIDs,
}) {
  return (
    <SplitRow>
      <Row position="relative">
        <Row
          position="absolute"
          fullHeight
          edges="topStart"
          className={selectedCount > 0 ? "opacity-0 -z-10" : ""}
        >
          <Row spaceX="1">
            <Text weight="semibold">
              <Trans id="Dil_yn" /* Total: */ />
            </Text>{" "}
            {isDisabled ? <LoadingSpinner /> : <span>{items.length}</span>}
          </Row>
        </Row>
        <SelectedLinksRow
          className={joinClassNames(
            "dark:bg-zinc-700",
            selectedCount > 0 ? "opacity-1" : "opacity-0 pointer-events-none",
          )}
        >
          <ManageSharedLinksClearSelectionButton
            data-element-id="manage-shared-links-clear-selection-button"
            onClick={() => updateRecord(false)}
          >
            <SmallCloseIcon className="text-gray-500 dark:text-zinc-100 w-6 h-6" />
          </ManageSharedLinksClearSelectionButton>
          <Paragraph tone="captionGray" className="dark:text-zinc-100">
            <Trans
              id="7HsnfO"
              /* <0>{totalSelected}</0> selected */ values={{
                totalSelected: selectedCount,
              }}
              components={{
                0: <b />,
              }}
            />
            :
          </Paragraph>
          {isBusy && !deletingItemID ? (
            <Stack mx="4" tone="captionGray" weight="semibold">
              <LoadingSpinner />
            </Stack>
          ) : (
            <ConfirmationButton
              data-element-id="manage-shared-links-delete-selected-button"
              variant="linkStrong"
              tone="error"
              className="mx-2"
              onConfirmed={() => {
                deleteSharedLinks({
                  ids: Object.keys(selectedIDs).filter((item) => selectedIDs[item]),
                });
              }}
            >
              <Trans id="cnGeoo" /* Delete */ />
            </ConfirmationButton>
          )}
        </SelectedLinksRow>
      </Row>
      <SplitRow>
        <ConfirmationButton
          data-element-id="manage-shared-links-delete-all-button"
          variant="linkStrong"
          tone="error"
          className="mx-2"
          onConfirmed={() => {
            deleteSharedLinks({
              isDeleteAll: true,
            });
          }}
        >
          <Trans id="KZN4Lc" /* Delete All */ />
        </ConfirmationButton>
      </SplitRow>
    </SplitRow>
  );
}
