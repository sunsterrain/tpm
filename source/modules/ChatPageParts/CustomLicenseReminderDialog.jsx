import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { KeyAngledIcon } from "../icons/ReactIconsThreeGlyphPack.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";

import { ActionButton } from "../components/ui/ActionButton.jsx";
import { PrimaryDialogButton } from "../components/buttons/PrimaryDialogButton.jsx";
import { CustomLicenseReminderBuyButton } from "./CustomLicenseReminderDialogElements.jsx";
export function CustomLicenseReminderDialog({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
  const [secondsLeft, setSecondsLeft] = useState(5);
  useEffect(() => {
    if (open) {
      startCountdown();
    }
  }, [open]);
  const startCountdown = async () => {
    for (let index = 10; index >= 0; index--) {
      setSecondsLeft(index);
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  return (
    <AppDialog
      data-element-id="custom-license-reminder-dialog"
      wide={true}
      open={open}
      setOpen={(open) => {
        if (secondsLeft === 0) {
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
        <CustomLicenseReminderBuyButton
          data-element-id="custom-license-reminder-buy-button"
          onClick={() => {
            if (secondsLeft === 0) {
              setOpen(false);
            }
            setTimeout(() => {
              setOpenBuy(true);
            }, 1);
          }}
        >
          <span>
            {"→ "}
            <Trans id="5B9kHs" /* Buy a License Key */ />
          </span>
        </CustomLicenseReminderBuyButton>
      </CenteredActions>
      <Paragraph mt="4" scale="xs" layout="center">
        <Trans id="Wkdy65" /* Already purchased? */ />
      </Paragraph>
      <CenteredActions my="2" wrapItems gap="2">
        <PrimaryDialogButton
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            if (secondsLeft === 0) {
              setOpen(false);
            }
            setTimeout(() => {
              setOpenLicenseKey(true);
            }, 1);
          }}
        >
          <KeyAngledIcon className="w-4 h-4" />
          <span>
            <Trans id="IRwH-C" /* Enter License Key */ />
          </span>
        </PrimaryDialogButton>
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
          disabled={secondsLeft > 0}
          variant="field"
          gap="space1"
        >
          <span>
            <Trans
              id="aMPH6M"
              /* I'll do it later{0} */ values={{
                0: secondsLeft > 0 ? ` (${secondsLeft})` : "",
              }}
            />
          </span>
        </ActionButton>
      </CenteredActions>
    </AppDialog>
  );
}
