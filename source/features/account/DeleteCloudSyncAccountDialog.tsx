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
import { useEffect, useMemo, useState, type Dispatch, type SetStateAction } from "react";

import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";

import { ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import { DialogFooterButton } from "../../shared/ui/buttons/DialogFooterButton.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

import { Field, type FieldProps } from "../../shared/ui/Field.tsx";

import type { CloudUser } from "../../shared/types";

function DeleteCloudSyncAccountConfirmInput(props: FieldProps) {
  return (
    <Field
      variant="ringed"
      layout="borderless"
      className="rounded-md w-full resize-none sm:leading-6 shadow-sm sm:text-sm max-w-[400px] mx-auto relative placeholder:text-gray-400 focus:ring-inset sm:py-1.5 min-h-[36px] max-h-[500px] dark:bg-zinc-600 dark:ring-gray-500 dark:focus:ring-blue-500"
      {...props}
    />
  );
}

function DeleteCloudSyncAccountConfirmButton(props: ButtonProps) {
  return (
    <Button
      variant="danger"
      className="rounded-md font-medium inline-flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-offset-2 transition-colors text-sm px-4 py-2 whitespace-nowrap disabled:cursor-default space-x-2"
      {...props}
    />
  );
}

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
      toast.success(CoreI18n._("Cloud Sync account deleted."));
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
      <div className="text-center flex items-center justify-center mx-auto h-16 w-16 flex-shrink-0 rounded-full bg-red-100">
        <ExclamationTriangleIcon aria-hidden="true" className="h-8 w-8 text-red-600" />
      </div>
      <h2 className="text-center text-lg font-bold mt-3 mb-6 leading-6 text-red-600">
        <Trans id="Delete Cloud Sync account" />
      </h2>
      <div className="space-y-3 text-base text-center">
        <p>
          <Trans id="This permanently deletes your Cloud Sync account and signs you out from Cloud Sync on this device." />
        </p>
        <p className="font-bold">
          <Trans id="Your synced cloud data will no longer be accessible." />
        </p>
        <p>
          <Trans id="This action cannot be undone." />
        </p>
      </div>
      <div className="mt-6 space-y-2 text-center">
        <p>
          <Trans
            id={'Type "{confirmationValue}" to confirm:'}
            values={{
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
      </div>
      {errorMessage ? (
        <ErrorMessage className="my-6 text-center"> {errorMessage}</ErrorMessage>
      ) : null}
      <div className="flex flex-col items-center justify-center gap-2 text-center mt-8">
        <DeleteCloudSyncAccountConfirmButton
          data-element-id="delete-cloud-sync-account-confirm-button"
          onClick={deleteAccount}
          disabled={isDeleting || !confirmationValue || typedConfirmation !== confirmationValue}
        >
          {isDeleting ? (
            <>
              <LoadingSpinner />
              <span>
                <Trans id="Delete" />
              </span>
            </>
          ) : (
            <span>
              <Trans id="Yes, delete account" />
            </span>
          )}
        </DeleteCloudSyncAccountConfirmButton>
        <DialogFooterButton
          data-element-id="delete-cloud-sync-account-cancel-button"
          onClick={() => setOpen(false)}
          disabled={isDeleting}
          className="disabled:text-white"
        >
          <Trans id="Cancel" />
        </DialogFooterButton>
      </div>
    </AppDialog>
  );
}
