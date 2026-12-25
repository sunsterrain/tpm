import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";

import { CenteredTitle } from "../components/blocks/CenteredTitle.jsx";

import {
  MacAppDismissButton,
  MacAppDownloadLink,
} from "./MacAppDialogElements.jsx";
export function MacAppDialog() {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  useMountEffect(() => {
    if (
      !isDismissed &&
      window.navigator.userAgent.includes("TypingMindMac") &&
      window.location.origin === "https://www.typingmind.com"
    ) {
      setIsOpen(true);
    }
  });
  return (
    <AppDialog
      data-element-id="mac-app-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      wide={true}
    >
      <CenteredTitle>
        <Trans id="ls6PRs" /* Upgrade to our new desktop app! */ />
      </CenteredTitle>
      <Stack my="2" textAlign="start" textSize="sm">
        <Trans
          id="D7Tm8N" /* Our new PWA desktop app is faster, more reliable, and receive updates more frequently. Upg... */
        />
      </Stack>
      <Stack my="2" textAlign="start" textSize="sm">
        <Trans
          id="Av1IfJ" /* Due to our team's limited capacity, we will no longer provide updates to this Mac app. We... */
        />
      </Stack>
      <CenteredActions mt="4" gap="2">
        <MacAppDownloadLink
          data-element-id="mac-app-download-link"
          target="_blank"
          href="https://www.typingmind.com/apps"
        >
          <span>
            <Trans id="mA9qRK" /* Upgrade to PWA desktop app */ />
          </span>
        </MacAppDownloadLink>
        <MacAppDismissButton
          data-element-id="mac-app-dismiss-button"
          onClick={() => {
            setIsDismissed(true);
            setIsOpen(false);
          }}
        >
          <span>
            <Trans id="Dd7YLj" /* Maybe later */ />
          </span>
        </MacAppDismissButton>
      </CenteredActions>
    </AppDialog>
  );
}
