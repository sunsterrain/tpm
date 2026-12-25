import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useState } from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { Button } from "../components/ui/Button.jsx";
import { CenteredTitle } from "../components/blocks/CenteredTitle.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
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
        <Anchor
          data-element-id="mac-app-download-link"
          target="_blank"
          href="https://www.typingmind.com/apps"
          layout="inlineRow"
          tone="white"
          scale="sm"
          weight="medium"
          rounded="md"
          px="4"
          py="2"
          fill="accent"
          line="transparent"
          border
          shadow="sm"
          className="hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            <Trans id="mA9qRK" /* Upgrade to PWA desktop app */ />
          </span>
        </Anchor>
        <Button
          data-element-id="mac-app-dismiss-button"
          onClick={() => {
            setIsDismissed(true);
            setIsOpen(false);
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
          shadow="sm"
          hoverFill="grayDeep"
          focusRingColor="gray"
          className="bg-gray-600 disabled:bg-gray-500"
        >
          <span>
            <Trans id="Dd7YLj" /* Maybe later */ />
          </span>
        </Button>
      </CenteredActions>
    </AppDialog>
  );
}
