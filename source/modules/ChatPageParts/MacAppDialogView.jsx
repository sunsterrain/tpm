import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { AppDialog } from "../Dialog.jsx";
import { Trans } from "@lingui/react";
export function MacAppDialogView() {
  let [e, t] = React.useState(false),
    [s, a] = React.useState(false);
  MountEffectHook(() => {
    !e &&
      window.navigator.userAgent.includes("TypingMindMac") &&
      "https://www.typingmind.com" === window.location.origin &&
      a(true);
  });
  return (
    <AppDialog
      data-element-id="mac-app-dialog"
      open={s}
      setOpen={a}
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
        <a
          data-element-id="mac-app-download-link"
          target="_blank"
          href="https://www.typingmind.com/apps"
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            <Trans id="mA9qRK" />
          </span>
        </a>
        <button
          data-element-id="mac-app-dismiss-button"
          onClick={() => {
            t(true);
            a(false);
          }}
          className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-gray-600 hover:bg-gray-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 space-x-1 disabled:bg-gray-500"
        >
          <span>
            <Trans id="Dd7YLj" />
          </span>
        </button>
      </div>
    </AppDialog>
  );
}
