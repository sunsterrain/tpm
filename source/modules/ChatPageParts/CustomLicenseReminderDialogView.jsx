import * as React from "react";
import "../ChatPage.jsx";
import { KeyAngledIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
export function CustomLicenseReminderDialogView({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  let [count, setCount] = React.useState(5);
  React.useEffect(() => {
    open && callback();
  }, [open]);
  let callback = async () => {
    for (let index = 10; index >= 0; index--) {
      setCount(index);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  return (
    <AppDialog
      data-element-id="custom-license-reminder-dialog"
      wide={true}
      open={open}
      setOpen={(open2) => {
        0 === count && setOpen(open2);
      }}
      showCloseButton={false}
    >
      <Text as="h2" layout="center" scale="xl" weight="bold">
        <Trans id="R0g4gG" />
      </Text>
      <Text as="p" my="4" scale="sm" layout="center">
        <b>
          <Trans
            id="pKmr0j"
            components={{
              0: <Text tone="error" />,
            }}
          />
        </b>
      </Text>
      <Stack
        my="4"
        textAlign="center"
        layout="row"
        align="center"
        justify="center"
        wrapItems
        gap="2"
      >
        <button
          data-element-id="custom-license-reminder-buy-button"
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-green-600 hover:bg-green-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" />
          </span>
        </button>
      </Stack>
      <Text as="p" mt="4" scale="xs" layout="center">
        <Trans id="Wkdy65" />
      </Text>
      <Stack
        my="2"
        textAlign="center"
        layout="row"
        align="center"
        justify="center"
        wrapItems
        gap="2"
      >
        <button
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" />
          </span>
        </button>
      </Stack>
      <Stack
        mt="4"
        textAlign="center"
        layout="row"
        align="center"
        justify="center"
        spaceX="2"
      >
        <Button
          data-element-id="custom-license-reminder-later-button"
          onClick={() => {
            setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          disabled={count > 0}
          layout="inlineRow"
          padding="md"
          scale="sm"
          className="font-medium rounded-md text-gray-800 dark:text-zinc-100 dark:disabled:text-zinc-600"
          focusRing
          extraClassName="focus:ring-blue-500 space-x-1 disabled:text-gray-400"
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
    </AppDialog>
  );
}
