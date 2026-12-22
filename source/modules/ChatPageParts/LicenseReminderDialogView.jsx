import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "./LicensePricing.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function LicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [count, setCount] = React.useState(5),
    chatRuntimeContext = useChatRuntimeContext();
  React.useEffect(() => {
    open && callback();
  }, [open]);
  let callback = async () => {
    for (let index = 10; index >= 0; index--) {
      setCount(index);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  return chatRuntimeContext?.serverHostConfig?.managed ? null : (
    <AppDialog
      data-element-id="license-reminder-dialog"
      max={true}
      open={open}
      setOpen={(open2) => {
        0 === count && setOpen(open2);
      }}
      showCloseButton={false}
    >
      <div className="mb-4 p-4 border-4 border-red-500 shadow rounded-xl">
        <Text as="h2" scale="xl" weight="bold">
          <Trans id="SXr4Up" />
        </Text>
        <Text as="p" my="2">
          <Trans
            id="Ny0rdk"
            components={{
              0: <Text tone="error" />,
              1: <b />,
            }}
          />
        </Text>
        <Text as="p" my="4" scale="sm">
          <b>
            <Trans
              id="iUALO0"
              components={{
                0: <Text tone="error" />,
              }}
            />
          </b>
        </Text>
        <Stack mt="4" layout="row" align="center" justify="center" spaceX="2">
          <button
            data-element-id="license-reminder-later-button"
            onClick={() => {
              setOpen(false);
            }}
            disabled={count > 0}
            className="inline-flex items-center px-4 py-2 text-sm font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:text-gray-400 border shadow border-gray-200 dark:border-gray-700"
          >
            <span>
              <Trans
                id="aMPH6M"
                values={{
                  0: count > 0 ? ` (${count})` : "",
                }}
              />
            </span>
          </button>
        </Stack>
      </div>
      <LicensePricing
        onChangeLicenseKey={() => {
          setTimeout(() => {
            setOpenLicenseKey(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}
