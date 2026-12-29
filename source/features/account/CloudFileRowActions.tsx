import { tooltip } from "../../shared/ui/tooltip.ts";
import { FileTableCell } from "../../shared/ui/common/FileTableCell.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";

interface CloudFileRowActionsProps {
  deletingItemID: string | null;
  item: any;
  isBusy: boolean;
  setDeletingItemID: (id: null) => void;
  permanentlyDeleteFiles: (files: File[]) => void;
  pendingFileID: string | null;
  setPendingFileID: (id: null) => void;
  restoreFiles: (files: File[]) => void;
}

export function CloudFileRowActions({
  deletingItemID,
  item,
  isBusy,
  setDeletingItemID,
  permanentlyDeleteFiles,
  pendingFileID,
  setPendingFileID,
  restoreFiles,
}: CloudFileRowActionsProps) {
  return (
    <FileTableCell minWidth="160px">
      <Row justify="end" gap="3">
        <Stack position="relative">
          {deletingItemID === item.id ? (
            <CenteredRow>
              <LoadingSpinner />
            </CenteredRow>
          ) : (
            <ConfirmationButton
              data-element-id="cloud-files-permanent-delete-button"
              variant="linkStrong"
              tone="danger"
              disabled={isBusy}
              onConfirmed={async () => {
                setDeletingItemID(item.id);
                await permanentlyDeleteFiles([item]);
                setDeletingItemID(null);
              }}
              confirmText={() => (
                <Text
                  {...tooltip(
                    i18n._({
                      id: "HiwCVF" /* This action is not undoable. Click again to confirm. */,
                    }),
                  )}
                  tone="danger"
                  weight="semibold"
                  underlineOnHover
                >
                  <Trans id="Aqw8Kb" /* Sure? */ />
                </Text>
              )}
            >
              <Trans id="cnGeoo" /* Delete */ />
            </ConfirmationButton>
          )}
        </Stack>
        <Stack position="relative">
          {pendingFileID === item.id ? (
            <CenteredRow>
              <LoadingSpinner />
            </CenteredRow>
          ) : (
            <Button
              data-element-id="cloud-files-restore-button"
              variant="linkStrong"
              tone="positive"
              disabled={isBusy}
              onClick={async (event) => {
                event.stopPropagation();
                setPendingFileID(item.id);
                await restoreFiles([item]);
                setPendingFileID(null);
              }}
            >
              <Trans id="yKu_3Y" /* Restore */ />
            </Button>
          )}
        </Stack>
      </Row>
    </FileTableCell>
  );
}
