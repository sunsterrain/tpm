import { Text } from "../../shared/ui/Text.tsx";
import { ConfirmPhraseField } from "./ConfirmPhraseField.tsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ConfirmWarningIcon } from "./ui/ConfirmWarningIcon.tsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.tsx";
import { Trans, useLingui } from "@lingui/react";
import { RESOURCE_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.ts";
import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ConfirmCancelButton } from "./ui/ConfirmCancelButton.tsx";
import type { Dispatch, SetStateAction } from "react";

interface DeleteAllCloudFilesDialogProps {
  isBusy: boolean;
  isDeleting: boolean;
  dataType: string;
  deleteAllConfirmPhrase: string;
  confirmText: string;
  setConfirmText: Dispatch<SetStateAction<string>>;
  deleteAllFiles: () => void;
  setIsDeleteDialogOpen: Dispatch<SetStateAction<boolean>>;
}

export function DeleteAllCloudFilesDialog({
  isBusy,
  isDeleting,
  dataType,
  deleteAllConfirmPhrase,
  confirmText,
  setConfirmText,
  deleteAllFiles,
  setIsDeleteDialogOpen,
}: DeleteAllCloudFilesDialogProps) {
  const { i18n } = useLingui();
  return (
    <WarningConfirmCard opacity={isBusy || isDeleting ? "muted" : undefined}>
      <Row align="start" gap="3">
        <ConfirmWarningIcon aria-hidden="true" />
        <YellowNoticeColumn>
          <p>
            <Trans
              id="GVmPdt"
              /* Are you sure you want to delete all {0}? This will delete every item of this type from clo... */ values={{
                0: i18n._(RESOURCE_TYPE_LABEL_MESSAGES[dataType]),
              }}
            />
          </p>
          <ConfirmPhraseField
            elementId="cloud-files-delete-all-confirm-input"
            instructions={
              <Trans
                id="hUL_8-"
                /* To confirm, type <0>"{deleteAllConfirmPhrase}"</0> in the box below: */ values={{
                  deleteAllConfirmPhrase,
                }}
                components={{
                  0: <b />,
                }}
              />
            }
            value={confirmText}
            onValueChange={setConfirmText}
            disabled={isBusy || isDeleting}
          />
          <Row gap="2">
            <DestructiveConfirmButton
              data-element-id="cloud-files-delete-all-confirm-button"
              type="button"
              onClick={() => deleteAllFiles()}
              disabled={
                isBusy || isDeleting || confirmText.trim().toLowerCase() !== deleteAllConfirmPhrase
              }
            >
              <Text opacity={isDeleting ? "none" : undefined}>
                <Trans id="XHovrD" /* Yes, Delete all */ />
              </Text>
              {isDeleting ? (
                <Box edges="center" position="absolute">
                  <LoadingSpinner />
                </Box>
              ) : null}
            </DestructiveConfirmButton>
            <ConfirmCancelButton
              data-element-id="cloud-files-delete-all-cancel-button"
              type="button"
              onClick={() => {
                setIsDeleteDialogOpen(false);
                setConfirmText("");
              }}
              disabled={isBusy || isDeleting}
            >
              <Trans id="dEgA5A" /* Cancel */ />
            </ConfirmCancelButton>
          </Row>
        </YellowNoticeColumn>
      </Row>
    </WarningConfirmCard>
  );
}
