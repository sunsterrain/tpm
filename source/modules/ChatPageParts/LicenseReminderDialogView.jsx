import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "./LicensePricing.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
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
        <p className=" my-2">
          <Trans
            id="Ny0rdk"
            components={{
              0: <Text as="span" tone="error" />,
              1: <b />,
            }}
          />
        </p>
        <Text as="p" scale="sm" className="my-4">
          <b>
            <Trans
              id="iUALO0"
              components={{
                0: <Text as="span" tone="error" />,
              }}
            />
          </b>
        </Text>
        <Stack
          layout="row"
          align="center"
          justify="center"
          className="mt-4 space-x-2"
        >
          <Button
            data-element-id="license-reminder-later-button"
            onClick={() => {
              setOpen(false);
            }}
            disabled={count > 0}
            variant="field"
            rounded="md"
            weight="medium"
            layout="inlineRow"
            gap="space1"
            focusRing
            scale="sm"
            padding="md"
            border
            className="shadow border-gray-200 dark:border-gray-700"
          >
            <span>
              <Trans
                id="aMPH6M"
                values={{
                  0: count > 0 ? ` (${count})` : "",
                }}
              />
            </span>
          </Button>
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
