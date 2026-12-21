import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
import { MacAppDownloadLink } from "../components/links/MacAppDownloadLink.jsx";
import { MacAppDismissButton } from "../components/buttons/MacAppDismissButton.jsx";
export function MacAppDialogView() {
  let [flag, setFlag] = React.useState(false),
    [isOpen, setIsOpen] = React.useState(false);
  MountEffectHook(() => {
    !flag &&
      window.navigator.userAgent.includes("TypingMindMac") &&
      "https://www.typingmind.com" === window.location.origin &&
      setIsOpen(true);
  });
  return (
    <AppDialog
      data-element-id="mac-app-dialog"
      open={isOpen}
      setOpen={setIsOpen}
      showCloseButton={false}
      wide={true}
    >
      <h2 className="text-center text-xl font-bold flex items-center justify-center space-x-2">
        <span>
          <Trans id="ls6PRs" />
        </span>
      </h2>
      <div className="my-2 text-start text-sm">
        <Trans id="D7Tm8N" />
      </div>
      <div className="my-2 text-start text-sm">
        <Trans id="Av1IfJ" />
      </div>
      <div className="mt-4 text-center gap-2 flex items-center justify-center">
        <MacAppDownloadLink
          target="_blank"
          href="https://www.typingmind.com/apps"
        >
          <span>
            <Trans id="mA9qRK" />
          </span>
        </MacAppDownloadLink>
        <MacAppDismissButton
          onClick={() => {
            setFlag(true);
            setIsOpen(false);
          }}
        >
          <span>
            <Trans id="Dd7YLj" />
          </span>
        </MacAppDismissButton>
      </div>
    </AppDialog>
  );
}
