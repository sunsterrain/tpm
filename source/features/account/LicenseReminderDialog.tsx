import { useEffect, useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "../marketing/LicensePricing.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { Dispatch, SetStateAction, ComponentProps } from "react";

function LicenseReminderCard(props: StackProps) {
  return (
    <Box padding="4" rounded="xl" mb="4" className="border-4 border-red-500 shadow" {...props} />
  );
}

function LicenseReminderLaterButton(props: ComponentProps<typeof ActionButton>) {
  return (
    <ActionButton
      variant="field"
      gap="space1"
      border
      className="shadow border-gray-200 dark:border-gray-700"
      {...props}
    />
  );
}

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
      <LicenseReminderCard>
        <Heading scale="xl" weight="bold">
          <Trans id="SXr4Up" /* Thank you for using TypingMind */ />
        </Heading>
        <Paragraph my="2">
          <Trans
            id="Ny0rdk"
            /* You are using the <0><1>free trial</1></0> version. */ components={{
              0: <Text tone="error" />,
              1: <b />,
            }}
          />
        </Paragraph>
        <Paragraph my="4" scale="sm">
          <b>
            <Trans
              id="iUALO0"
              /* <0>Chat history is not saved</0> and other premium features will be limited in the free tr... */ components={{
                0: <Text tone="error" />,
              }}
            />
          </b>
        </Paragraph>
        <CenteredRow mt="4" spaceX="2">
          <LicenseReminderLaterButton
            data-element-id="license-reminder-later-button"
            onClick={() => {
              setOpen(false);
            }}
            disabled={secondsLeft > 0}
          >
            <span>
              <Trans
                id="aMPH6M"
                /* I'll do it later{0} */ values={{
                  0: secondsLeft > 0 ? ` (${secondsLeft})` : "",
                }}
              />
            </span>
          </LicenseReminderLaterButton>
        </CenteredRow>
      </LicenseReminderCard>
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
