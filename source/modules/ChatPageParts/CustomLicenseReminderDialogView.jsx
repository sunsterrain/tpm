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
      <Text as="h2" scale="xl" weight="bold" layout="center">
        <Trans id="R0g4gG" />
      </Text>
      <Text as="p" scale="sm" layout="center" className="my-4">
        <b>
          <Trans
            id="pKmr0j"
            components={{
              0: <Text as="span" tone="error" />,
            }}
          />
        </b>
      </Text>
      <Stack
        layout="wrap"
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        className="my-4"
      >
        <Button
          data-element-id="custom-license-reminder-buy-button"
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="space1"
          focusRing
          scale="sm"
          padding="md"
          border
          className="border-transparent shadow-sm text-white bg-green-600 hover:bg-green-700 focus:ring-green-500 disabled:bg-gray-500"
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" />
          </span>
        </Button>
      </Stack>
      <Text as="p" scale="xs" layout="center" className="mt-4">
        <Trans id="Wkdy65" />
      </Text>
      <Stack
        layout="wrap"
        align="center"
        justify="center"
        gap="2"
        textAlign="center"
        className="my-2"
      >
        <Button
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            0 === count && setOpen(false);
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
          variant="primaryFlat"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="space1"
          focusRing
          scale="sm"
          padding="md"
          border
          className="border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" />
          </span>
        </Button>
      </Stack>
      <Stack
        layout="row"
        align="center"
        justify="center"
        textAlign="center"
        className="mt-4 space-x-2"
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
          variant="field"
          rounded="md"
          weight="medium"
          layout="inlineRow"
          gap="space1"
          focusRing
          scale="sm"
          padding="md"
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
