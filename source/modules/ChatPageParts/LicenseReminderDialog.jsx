import { useEffect, useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { LicensePricing } from "./LicensePricing.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";

import {
  LicenseReminderLaterButton,
  ThankYouForUsingTypingMindCard,
} from "./LicenseReminderDialogElements.jsx";
export function LicenseReminderDialog({
  open,
  setOpen,
  setOpenLicenseKey,
  setOpenBuy,
}) {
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
      await new Promise((resolve) => setTimeout(resolve, 1e3));
    }
  };
  if (chatRuntimeContext?.serverHostConfig?.managed) return null;
  return (
    <AppDialog
      data-element-id="license-reminder-dialog"
      max={true}
      open={open}
      setOpen={(open) => {
        if (secondsLeft === 0) {
          setOpen(open);
        }
      }}
      showCloseButton={false}
    >
      <ThankYouForUsingTypingMindCard>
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
      </ThankYouForUsingTypingMindCard>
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
