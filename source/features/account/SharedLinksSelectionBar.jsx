import { tooltip } from "../../shared/ui/tooltip.js";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ChipIconButton } from "./ui/ChipIconButton.jsx";
import { CompactCloseIcon } from "./ui/CompactCloseIcon.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { TrailingMutedText } from "./ui/TrailingMutedText.jsx";
import { SmallTrashIcon } from "./ui/SmallTrashIcon.jsx";

export function SharedLinksSelectionBar({
  selectedCount,
  isLoading,
  sortedLinksCount,
  selectAll,
  deleteSharedLinks,
  isUpdating,
  deletingItemID,
}) {
  return (
    <SplitRow
      gap="4"
      rounded="xl"
      fill="mist"
      px={selectedCount > 0 ? "4" : undefined}
      py={selectedCount > 0 ? "2" : undefined}
      padding={selectedCount > 0 ? undefined : "4"}
    >
      <Row gap="1" tone="bodyLight">
        <Text weight="semibold">
          <Trans id="Dil_yn" /* Total: */ />
        </Text>{" "}
        {isLoading ? (
          <LoadingSpinner />
        ) : (
          <span>
            <Trans
              id="_u-62Z"
              /* {sortedLinksCount} items */ values={{
                sortedLinksCount,
              }}
            />
          </span>
        )}
      </Row>
      {selectedCount > 0 ? (
        <Row gap="3">
          <Row gap="2" tone="bodyLight">
            <ChipIconButton
              data-element-id="shared-links-clear-selection-button"
              onClick={() => selectAll(false)}
            >
              <CompactCloseIcon />
            </ChipIconButton>
            <span>
              {selectedCount} <Trans id="-6YAwo" /* selected */ />
            </span>
          </Row>
          <ConfirmationButton
            data-element-id="shared-links-delete-selected-button"
            variant="red"
            greyWhenDisabled="light"
            layout="inlineCenter"
            padding="cozy"
            rounded="lg"
            weight="medium"
            gap="1.5"
            transition="colors"
            scale="sm"
            align="center"
            wrap="nowrap"
            position="relative"
            overflowHidden
            outlineOffset
            onConfirmed={() => {
              deleteSharedLinks({
                isDeleteAll: true,
              });
            }}
            disabled={selectedCount === 0 || isUpdating}
            confirmText={() => (
              <Text
                {...tooltip(
                  CoreI18n._({
                    id: "GdhD7H" /* Click again to confirm */,
                  }),
                )}
                tone="white"
                weight="medium"
                px="2.5"
              >
                <Trans id="Aqw8Kb" /* Sure? */ />
              </Text>
            )}
          >
            {isUpdating && !deletingItemID ? (
              <TrailingMutedText>
                <LoadingSpinner />
              </TrailingMutedText>
            ) : (
              <SmallTrashIcon />
            )}
            <Trans id="cnGeoo" /* Delete */ />
          </ConfirmationButton>
        </Row>
      ) : null}
    </SplitRow>
  );
}
