import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { KeyAngledIcon } from "../../shared/icons/KeyAngledIcon.tsx";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { PrimaryDialogButton } from "../../shared/ui/buttons/PrimaryDialogButton.tsx";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function CustomLicenseReminderBuyButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-4 py-2 border text-white border-transparent bg-green-600 shadow-sm hover:bg-green-700 focus:ring-green-500 disabled:bg-gray-500"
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
      <h2 className="text-center text-xl font-bold">
        <Trans id="You are using a preview version." />
      </h2>
      <p className="my-4 text-sm text-center">
        <b>
          <Trans
            id="<0>Chat history is not saved</0> and other premium features will be limited soon in the free trial version."
            components={{
              0: <span className="text-red-500" />,
            }}
          />
        </b>
      </p>
      <div className="text-center flex items-center justify-center my-4 flex-wrap gap-2">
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
            <Trans id=" Buy a License Key" />
          </span>
        </CustomLicenseReminderBuyButton>
      </div>
      <p className="mt-4 text-xs text-center">
        <Trans id="Already purchased?" />
      </p>
      <div className="text-center flex items-center justify-center my-2 flex-wrap gap-2">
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
          <Trans id="Enter License Key" />
        </PrimaryDialogButton>
      </div>
      <div className="text-center flex items-center justify-center mt-4 space-x-2">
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
          className="space-x-1"
        >
          <span>
            <Trans
              id="I'll do it later{0}"
              values={{
                0: secondsLeft > 0 ? ` (${secondsLeft})` : "",
              }}
            />
          </span>
        </ActionButton>
      </div>
    </AppDialog>
  );
}
