import { SplitRow } from "../../../shared/ui/SplitRow.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../../shared/icons/LoadingSpinner.tsx";
import {
  SelectedLinksRow,
  ManageSharedLinksClearSelectionButton,
} from "./ManageSharedLinksElements.tsx";
import { SmallCloseIcon } from "../../../shared/icons/libraryIcons.ts";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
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
    <SplitRow>
      <Row position="relative">
        <Row
          position="absolute"
          fullHeight
          edges="topStart"
          layer={selectedCount > 0 ? "-10" : undefined}
          opacity={selectedCount > 0 ? "none" : undefined}
        >
          <Row spaceX="1">
            <Text weight="semibold">
              <Trans id="Dil_yn" /* Total: */ />
            </Text>{" "}
            {isLoading ? <LoadingSpinner /> : <span>{links.length}</span>}
          </Row>
        </Row>
        <SelectedLinksRow
          opacity={selectedCount > 0 ? "1" : "none"}
          clickThrough={!(selectedCount > 0)}
          className="dark:bg-zinc-700"
        >
          <ManageSharedLinksClearSelectionButton
            data-element-id="manage-shared-links-clear-selection-button"
            onClick={() => selectAll(false)}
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
          {isUpdating && !deletingItemID ? (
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
