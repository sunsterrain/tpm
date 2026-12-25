import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { useEffect, useMemo, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.jsx";
import {
  DeleteAccountWarningBadge,
  DeleteCloudSyncAccountConfirmButton,
  DeleteCloudSyncAccountConfirmInput,
  DeleteCloudSyncAccountDialogHeading,
  DeleteColumn,
} from "./DeleteCloudSyncAccountDialogElements.jsx";

export function DeleteCloudSyncAccountDialog({ open, setOpen, cloudUser }) {
  const { i18n } = useLingui();
  const [isDeleting, setIsDeleting] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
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
      const response = await fetch(resolveApiOrigin() + "/api/cloud/account", {
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        method: "DELETE",
      });
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsDeleting(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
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
        <ExclamationTriangleIcon
          aria-hidden="true"
          className="h-8 w-8 text-red-600"
        />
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
          <Trans
            id="_3UNhI" /* Your synced cloud data will no longer be accessible. */
          />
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
          disabled={
            isDeleting ||
            !confirmationValue ||
            typedConfirmation !== confirmationValue
          }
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
          className="disabled:text-white"
        >
          <Trans id="dEgA5A" /* Cancel */ />
        </DialogFooterButton>
      </DeleteColumn>
    </AppDialog>
  );
}
