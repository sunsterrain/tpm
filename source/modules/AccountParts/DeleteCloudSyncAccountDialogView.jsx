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
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      <Stack
        mx="auto"
        layout="row"
        className="h-16 w-16"
        shrinkNone
        align="center"
        justify="center"
        rounded="full"
        extraClassName="bg-red-100"
        textAlign="center"
      >
        <AccountView aria-hidden="true" className="h-8 w-8 text-red-600" />
      </Stack>
      <Text
        as="h2"
        mt="3"
        mb="6"
        scale="lg"
        weight="bold"
        className="leading-6 text-red-600"
        layout="center"
      >
        <Trans id="jNPtQ7" />
      </Text>
      <Stack space="3" textSize="base" textAlign="center">
        <p>
          <Trans id="ac6fgS" />
        </p>
        <Text as="p" weight="bold">
          <Trans id="_3UNhI" />
        </Text>
        <p>
          <Trans id="2xOCJW" />
        </p>
      </Stack>
      <Stack mt="6" space="2" textAlign="center">
        <p>
          <Trans
            id="uFBYYg"
            values={{
              confirmationValue: value2,
            }}
          />
        </p>
        <input
          data-element-id="delete-cloud-sync-account-confirm-input"
          disabled={isDisabled}
          type="text"
          className="max-w-[400px] mx-auto relative block w-full rounded-md border-0 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 placeholder:text-gray-400 focus:ring-2 focus:ring-inset focus:ring-blue-600 sm:py-1.5 sm:text-sm sm:leading-6 min-h-[36px] max-h-[500px] resize-none dark:bg-zinc-600 dark:text-white dark:ring-gray-500 dark:focus:ring-blue-500"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
        />
      </Stack>
      {state ? (
        <Text as="p" my="6" scale="sm" tone="error" layout="center">
          {" "}
          {state}
        </Text>
      ) : null}
      <Stack
        mt="8"
        textAlign="center"
        gap="2"
        layout="row"
        align="center"
        justify="center"
        className="flex-col"
      >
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
        <button
          data-element-id="delete-cloud-sync-account-cancel-button"
          onClick={() => setOpen(false)}
          disabled={isDisabled}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-1 dark:text-gray-200 disabled:text-white"
        >
          <Trans id="dEgA5A" />
        </button>
      </Stack>
    </AppDialog>
  );
}
