import { ConfirmPhraseField } from "./ConfirmPhraseField.tsx";
import { WarningConfirmCard } from "../../shared/ui/layout/WarningConfirmCard.tsx";

import { ConfirmWarningIcon } from "./ui/ConfirmWarningIcon.tsx";
import { YellowNoticeColumn } from "../../shared/ui/common/YellowNoticeColumn.tsx";
import { Trans, useLingui } from "@lingui/react";
import { RESOURCE_TYPE_LABEL_MESSAGES } from "../backup/dataTypes.ts";
import { DestructiveConfirmButton } from "./ui/DestructiveConfirmButton.tsx";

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
    <WarningConfirmCard className={isBusy || isDeleting ? "opacity-70" : ""}>
      <div className="flex items-start gap-3">
        <ConfirmWarningIcon aria-hidden="true" />
        <YellowNoticeColumn>
          <p>
            <Trans
              id="Are you sure you want to delete all {0}? This will delete every item of this type from cloud storage and the corresponding local data as well. To prevent data loss, consider using Manual Backup to export your data into a file."
              values={{
                0: i18n._(RESOURCE_TYPE_LABEL_MESSAGES[dataType]),
              }}
            />
          </p>
          <ConfirmPhraseField
            elementId="cloud-files-delete-all-confirm-input"
            instructions={
              <Trans
                id={'To confirm, type <0>"{deleteAllConfirmPhrase}"</0> in the box below:'}
                values={{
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
          <div className="flex items-center gap-2">
            <DestructiveConfirmButton
              data-element-id="cloud-files-delete-all-confirm-button"
              type="button"
              onClick={() => deleteAllFiles()}
              disabled={
                isBusy || isDeleting || confirmText.trim().toLowerCase() !== deleteAllConfirmPhrase
              }
            >
              <span className={isDeleting ? "opacity-0" : ""}>
                <Trans id="Yes, Delete all" />
              </span>
              {isDeleting ? (
                <div className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 absolute">
                  <LoadingSpinner />
                </div>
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
              <Trans id="Cancel" />
            </ConfirmCancelButton>
          </div>
        </YellowNoticeColumn>
      </div>
    </WarningConfirmCard>
  );
}
