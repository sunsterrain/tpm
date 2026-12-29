import { type ComponentProps, useState } from "react";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { Trans } from "@lingui/react";

import { CenteredTitle } from "../../shared/ui/blocks/CenteredTitle.tsx";

import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function MacAppDownloadLink(props: ComponentProps<"a">) {
  return (
    <a
      className="inline-flex items-center text-white text-sm font-medium rounded-md px-4 py-2 bg-blue-600 border-transparent border shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
      {...props}
    />
  );
}

function MacAppDismissButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center space-x-1 focus:outline-none focus:ring-2 focus:ring-offset-2 text-sm px-4 py-2 border text-white border-transparent shadow-sm hover:bg-gray-700 focus:ring-gray-500 bg-gray-600 disabled:bg-gray-500"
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
        <Trans id="Upgrade to our new desktop app!" />
      </CenteredTitle>
      <div className="my-2 text-start text-sm">
        <Trans id="Our new PWA desktop app is faster, more reliable, and receive updates more frequently. Upgrade now to enjoy the best TypingMind experience!" />
      </div>
      <div className="my-2 text-start text-sm">
        <Trans id="Due to our team's limited capacity, we will no longer provide updates to this Mac app. We recommend you to switch to the new PWA desktop app for the best experience." />
      </div>
      <div className="text-center flex items-center justify-center mt-4 gap-2">
        <MacAppDownloadLink
          data-element-id="mac-app-download-link"
          target="_blank"
          href="https://www.typingmind.com/apps"
        >
          <span>
            <Trans id="Upgrade to PWA desktop app" />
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
            <Trans id="Maybe later" />
          </span>
        </MacAppDismissButton>
      </div>
    </AppDialog>
  );
}
