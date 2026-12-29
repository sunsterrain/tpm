import { useEffect, useState } from "react";
import { KeyAngledIcon } from "../../shared/icons/KeyAngledIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { PrimaryDialogButton } from "../../shared/ui/buttons/PrimaryDialogButton.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { Dispatch, SetStateAction } from "react";

function CustomLicenseReminderBuyButton(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

interface CustomLicenseReminderDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setIsLicenseKeyDialogOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
}

export function CustomLicenseReminderDialog({
  open,
  setOpen,
  setIsLicenseKeyDialogOpen,
  setOpenBuy,
}: CustomLicenseReminderDialogProps) {
  const [secondsLeft, setSecondsLeft] = useState(5);
  useEffect(() => {
    if (open) {
      startCountdown();
    }
  }, [open]);
  const startCountdown = async () => {
    for (let index = 10; index >= 0; index--) {
      setSecondsLeft(index);
      await new Promise((resolve) => setTimeout(resolve, 1000));
    }
  };
  return (
    <AppDialog
      data-element-id="custom-license-reminder-dialog"
      size="lg"
      open={open}
      setOpen={(open: boolean) => {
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
          icon={<KeyAngledIcon className="w-4 h-4" />}
          data-element-id="custom-license-reminder-enter-key-button"
          onClick={() => {
            if (secondsLeft === 0) {
              setOpen(false);
            }
            setTimeout(() => {
              setIsLicenseKeyDialogOpen(true);
            }, 1);
          }}
        >
          <Trans id="IRwH-C" /* Enter License Key */ />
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
