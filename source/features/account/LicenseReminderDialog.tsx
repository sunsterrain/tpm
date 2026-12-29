import { useEffect, useState, type Dispatch, type SetStateAction } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "../marketing/LicensePricing.tsx";

import { ActionButton } from "../../shared/ui/ActionButton.tsx";

interface LicenseReminderDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setIsLicenseKeyDialogOpen: Dispatch<SetStateAction<boolean>>;
  setOpenBuy: Dispatch<SetStateAction<boolean>>;
}

export function LicenseReminderDialog({
  open,
  setOpen,
  setIsLicenseKeyDialogOpen,
  setOpenBuy,
}: LicenseReminderDialogProps) {
  const [secondsLeft, setSecondsLeft] = useState(5);
  const chatRuntimeContext = useChatRuntimeContext();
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
  if (chatRuntimeContext?.serverHostConfig?.managed) return null;
  return (
    <AppDialog
      data-element-id="license-reminder-dialog"
      size="3xl"
      open={open}
      setOpen={(open: boolean) => {
        if (secondsLeft === 0) {
          setOpen(open);
        }
      }}
      showCloseButton={false}
    >
      <div className="p-4 rounded-xl mb-4 border-4 border-red-500 shadow">
        <h2 className="text-xl font-bold">
          <Trans id="Thank you for using TypingMind" />
        </h2>
        <p className="my-2">
          <Trans
            id="You are using the <0><1>free trial</1></0> version."
            components={{
              0: <span className="text-red-500" />,
              1: <b />,
            }}
          />
        </p>
        <p className="my-4 text-sm">
          <b>
            <Trans
              id="<0>Chat history is not saved</0> and other premium features will be limited in the free trial version."
              components={{
                0: <span className="text-red-500" />,
              }}
            />
          </b>
        </p>
        <div className="flex items-center justify-center mt-4 space-x-2">
          <ActionButton
            variant="field"
            className="space-x-1 border shadow border-gray-200 dark:border-gray-700"
            data-element-id="license-reminder-later-button"
            onClick={() => {
              setOpen(false);
            }}
            disabled={secondsLeft > 0}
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
      </div>
      <LicensePricing
        onChangeLicenseKey={() => {
          setTimeout(() => {
            setIsLicenseKeyDialogOpen(true);
          }, 500);
        }}
      />
    </AppDialog>
  );
}
