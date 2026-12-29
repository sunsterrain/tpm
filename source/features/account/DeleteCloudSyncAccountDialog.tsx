import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { getResponseError } from "../../services/api/responseError.ts";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.tsx";
import {
  DeleteAccountWarningBadge,
  DeleteCloudSyncAccountConfirmButton,
  DeleteCloudSyncAccountConfirmInput,
  DeleteCloudSyncAccountDialogHeading,
  DeleteColumn,
} from "./DeleteCloudSyncAccountDialogElements.tsx";
import type { CloudUser } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface DeleteCloudSyncAccountDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  cloudUser: CloudUser;
}

export function DeleteCloudSyncAccountDialog({
  open,
  setOpen,
  cloudUser,
}: DeleteCloudSyncAccountDialogProps) {
  const { i18n }: any = useLingui();
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [typedConfirmation, setTypedConfirmation] = useState("");
  const confirmationValue = useMemo(
    () => cloudUser?.email || cloudUser?.externalUserID || "",
    [cloudUser?.email, cloudUser?.externalUserID],
  );
  useEffect(() => {
    if (open) {
      setTypedConfirmation("");
      setErrorMessage(null);
      setIsDeleting(false);
    }
  }, [open]);
  const deleteAccount = async () => {
    setIsDeleting(true);
    setErrorMessage("");
    try {
      const response = await fetchAsCloudUser(resolveApiOrigin() + "/api/cloud/account", {
        method: "DELETE",
      });
      const responseError = await getResponseError({ i18n, response });
      if (responseError) {
        setErrorMessage(responseError);
        setIsDeleting(false);
        return;
      }
      Cookies.remove("typingmindcloud_token");
      window.dispatchEvent(new Event("typingmindcloud_token_changed"));
      toast.success(
        CoreI18n._({
          id: "P5e3Xu" /* Cloud Sync account deleted. */,
        }),
      );
      setIsDeleting(false);
      setOpen(false);
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      setIsDeleting(false);
      console.error(error);
      captureException(error);
    }
  };
  return (
    <AppDialog
      data-element-id="delete-cloud-sync-account-dialog"
      size="lg"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <DeleteAccountWarningBadge>
        <ExclamationTriangleIcon aria-hidden="true" className="h-8 w-8 text-red-600" />
      </DeleteAccountWarningBadge>
      <DeleteCloudSyncAccountDialogHeading>
        <Trans id="jNPtQ7" /* Delete Cloud Sync account */ />
      </DeleteCloudSyncAccountDialogHeading>
      <Stack space="3" textSize="base" textAlign="center">
        <p>
          <Trans
            id="ac6fgS" /* This permanently deletes your Cloud Sync account and signs you out from Cloud Sync on this... */
          />
        </p>
        <Paragraph weight="bold">
          <Trans id="_3UNhI" /* Your synced cloud data will no longer be accessible. */ />
        </Paragraph>
        <p>
          <Trans id="2xOCJW" /* This action cannot be undone. */ />
        </p>
      </Stack>
      <Stack mt="6" space="2" textAlign="center">
        <p>
          <Trans
            id="uFBYYg"
            /* Type "{confirmationValue}" to confirm: */ values={{
              confirmationValue,
            }}
          />
        </p>
        <DeleteCloudSyncAccountConfirmInput
          data-element-id="delete-cloud-sync-account-confirm-input"
          disabled={isDeleting}
          type="text"
          value={typedConfirmation}
          onChange={(event) => {
            setTypedConfirmation(event.target.value);
          }}
        />
      </Stack>
      {errorMessage ? (
        <ErrorMessage my="6" layout="center">
          {" "}
          {errorMessage}
        </ErrorMessage>
      ) : null}
      <DeleteColumn>
        <DeleteCloudSyncAccountConfirmButton
          data-element-id="delete-cloud-sync-account-confirm-button"
          onClick={deleteAccount}
          disabled={isDeleting || !confirmationValue || typedConfirmation !== confirmationValue}
        >
          {isDeleting ? (
            <>
              <LoadingSpinner />
              <span>
                <Trans id="cnGeoo" /* Delete */ />
              </span>
            </>
          ) : (
            <span>
              <Trans id="GBtlRy" /* Yes, delete account */ />
            </span>
          )}
        </DeleteCloudSyncAccountConfirmButton>
        <DialogFooterButton
          data-element-id="delete-cloud-sync-account-cancel-button"
          onClick={() => setOpen(false)}
          disabled={isDeleting}
          mutedText="white"
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </DialogFooterButton>
      </DeleteColumn>
    </AppDialog>
  );
}
