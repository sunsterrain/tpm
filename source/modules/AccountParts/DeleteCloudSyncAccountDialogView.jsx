import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { messageFWsBTs5, AccountView } from "../Account.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { resolveApiOrigin, joinClassNames } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import JsCookieJsCookie from "js-cookie";
import { toast } from "react-hot-toast";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { DeleteCloudSyncAccountConfirmInput } from "../components/forms/DeleteCloudSyncAccountConfirmInput.jsx";
import { DeleteCloudSyncAccountCancelButton } from "../components/buttons/DeleteCloudSyncAccountCancelButton.jsx";
export function DeleteCloudSyncAccountDialogView({ open, setOpen, cloudUser }) {
  let { i18n } = useLingui(),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    [value, setValue] = React.useState(""),
    value2 = React.useMemo(
      () => cloudUser?.email || cloudUser?.externalUserID || "",
      [cloudUser?.email, cloudUser?.externalUserID],
    );
  React.useEffect(() => {
    if (open) {
      setValue("");
      setState(null);
      setIsDisabled(false);
    }
  }, [open]);
  let handleClick = async () => {
    setIsDisabled(true);
    setState("");
    try {
      let response = await fetch(resolveApiOrigin() + "/api/cloud/account", {
        headers: {
          "Content-Type": "application/json",
          Authorization:
            "Bearer " + JsCookieJsCookie.get("typingmindcloud_token"),
        },
        method: "DELETE",
      });
      if (response.status >= 400) {
        let data = await response.json();
        setState(
          handleI18nMessage({
            i18n,
            message: data.userMessage,
          }) || i18n._(messageFWsBTs5),
        );
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setState(i18n._(messageFWsBTs5));
        setIsDisabled(false);
        return;
      }
      JsCookieJsCookie.remove("typingmindcloud_token");
      window.dispatchEvent(new Event("typingmindcloud_token_changed"));
      toast.success(
        CoreI18n._({
          id: "P5e3Xu",
        }),
      );
      setIsDisabled(false);
      setOpen(false);
    } catch (error) {
      setState(i18n._(messageFWsBTs5));
      setIsDisabled(false);
      console.error(error);
      captureException(error);
    }
  };
  return (
    <AppDialog
      data-element-id="delete-cloud-sync-account-dialog"
      wide={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <div className="mx-auto flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-full bg-red-100 text-center">
        <AccountView aria-hidden="true" className="h-8 w-8 text-red-600" />
      </div>
      <h2 className="mt-3 mb-6 text-lg font-bold leading-6 text-red-600 text-center">
        <Trans id="jNPtQ7" />
      </h2>
      <div className="space-y-3 text-base text-center">
        <p>
          <Trans id="ac6fgS" />
        </p>
        <p className="font-bold">
          <Trans id="_3UNhI" />
        </p>
        <p>
          <Trans id="2xOCJW" />
        </p>
      </div>
      <div className="mt-6 space-y-2 text-center">
        <p>
          <Trans
            id="uFBYYg"
            values={{
              confirmationValue: value2,
            }}
          />
        </p>
        <DeleteCloudSyncAccountConfirmInput
          disabled={isDisabled}
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
        />
      </div>
      {state ? (
        <p className="my-6 text-sm text-red-500 text-center"> {state}</p>
      ) : null}
      <div className="mt-8 text-center gap-2 flex items-center justify-center flex-col">
        <button
          data-element-id="delete-cloud-sync-account-confirm-button"
          onClick={handleClick}
          disabled={isDisabled || !value2 || value !== value2}
          className={joinClassNames(
            "inline-flex items-center justify-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-2",
            "bg-red-600 hover:bg-red-700 focus:ring-red-500",
          )}
        >
          {isDisabled ? (
            <ReactJsxRuntime.Fragment>
              <LoadingSpinner />
              <span>
                <Trans id="cnGeoo" />
              </span>
            </ReactJsxRuntime.Fragment>
          ) : (
            <span>
              <Trans id="GBtlRy" />
            </span>
          )}
        </button>
        <DeleteCloudSyncAccountCancelButton
          onClick={() => setOpen(false)}
          disabled={isDisabled}
        >
          <Trans id="dEgA5A" />
        </DeleteCloudSyncAccountCancelButton>
      </div>
    </AppDialog>
  );
}
