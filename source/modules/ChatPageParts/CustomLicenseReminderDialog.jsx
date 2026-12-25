import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { KeyAngledIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Button } from "../components/ui/Button.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function CustomLicenseReminderDialog({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  const [count, setCount] = useState(5);
  useEffect(() => {
    if (open) {
      startCountdown();
    }
  }, [open]);
  const startCountdown = async () => {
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
      setOpen={(open) => {
        if (count === 0) {
          setOpen(open);
        }
      }}
      showCloseButton={false}
    >
      <DialogHeading weight="bold">
        <Trans id="R0g4gG" /* You are using a preview version. */ />
      </DialogHeading>
      <Paragraph my="4" scale="sm" layout="center">
        <b>
          <Trans
            id="pKmr0j"
            /* <0>Chat history is not saved</0> and other premium features will be limited soon in the fr... */ components={{
              0: <Text tone="error" />,
            }}
          />
        </b>
      </Paragraph>
      <CenteredActions my="4" wrapItems gap="2">
        <Button
          data-element-id="custom-license-reminder-buy-button"
          onClick={() => {
            if (count === 0) {
              setOpen(false);
            }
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
          tone="white"
          line="transparent"
          fill="greenStrong"
          shadow="sm"
          className="hover:bg-green-700 focus:ring-green-500 disabled:bg-gray-500"
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" /* Buy a License Key */ />
          </span>
        </Button>
      </CenteredActions>
      <Paragraph mt="4" scale="xs" layout="center">
        <Trans id="Wkdy65" /* Already purchased? */ />
      </Paragraph>
      <CenteredActions my="2" wrapItems gap="2">
        <ActionButton
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            if (count === 0) {
              setOpen(false);
            }
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
          variant="primaryFlat"
          gap="space1"
          border
          className="border-transparent shadow-sm focus:ring-blue-500 disabled:bg-gray-500"
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" /* Enter License Key */ />
          </span>
        </ActionButton>
      </CenteredActions>
      <CenteredActions mt="4" spaceX="2">
        <ActionButton
          data-element-id="custom-license-reminder-later-button"
          onClick={() => {
            setOpen(false);
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
          disabled={count > 0}
          variant="field"
          gap="space1"
        >
          <span>
            <Trans
              id="aMPH6M"
              /* I'll do it later{0} */ values={{
                0: count > 0 ? ` (${count})` : "",
              }}
            />
          </span>
        </ActionButton>
      </CenteredActions>
    </AppDialog>
  );
}
