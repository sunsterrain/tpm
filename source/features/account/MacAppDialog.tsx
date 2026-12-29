import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useState } from "react";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.tsx";
import { CenteredTitle } from "../../shared/ui/blocks/CenteredTitle.tsx";
import { Anchor } from "../../shared/ui/Anchor.tsx";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function MacAppDownloadLink(props: TextProps) {
  return (
    <Anchor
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
      {...props}
    />
  );
}

function MacAppDismissButton(props: ButtonProps) {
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
      shadow="sm"
      hoverFill="grayDeep"
      focusRingColor="gray"
      className="bg-gray-600 disabled:bg-gray-500"
      {...props}
    />
  );
}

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
      size="lg"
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
