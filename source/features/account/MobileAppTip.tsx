import { type ComponentProps, useState } from "react";

import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useInstallMobileTipDismissed } from "../settings/appPreferences.ts";
import { trackVercelEvent } from "./accountHelpers.ts";
import { countUserChats } from "../chat/history/chatList.ts";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";

function GetTheMobileAppCard({ className, ...props }: ComponentProps<"div">) {
  return (
    <div
      className={`transition data-[closed]:opacity-0 data-[enter]:data-[closed]:translate-y-[calc(100%+100px)] fixed p-4 rounded-xl border border-gray-200 bg-white z-[100] shadow-lg max-w-md duration-300 ${className ?? ""}`}
      {...props}
    />
  );
}

export function MobileAppTip({ requestShowTip }: { requestShowTip: (tipID: string) => boolean }) {
  const [show, setShow] = useState(false);
  const [installMobileTipDismissed, setInstallMobileTipDismissed] =
    useInstallMobileTipDismissed(false);
  const serverHostConfig = useServerHostConfig();
  const managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  useMountEffect(() => {
    checkShouldShow();
  });
  const checkShouldShow = async () => {
    if (
      !(installMobileTipDismissed || managed || (await countUserChats()) < 2) &&
      isWideViewport()
    ) {
      setTimeout(() => {
        if (requestShowTip("TIP_INSTALL_MOBILE_APP")) {
          trackVercelEvent("tip_install_mobile_app_shown");
          setShow(true);
        }
      }, 15_000);
    }
  };
  if (installMobileTipDismissed || managed) return null;
  return (
    <Transition show={show}>
      <GetTheMobileAppCard className="bottom-10 end-10 data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]">
        <div className={""}>
          <div className="flex justify-between items-center mb-2">
            <div className="font-semibold text-gray-800">
              <Trans id="Get the mobile app!" />
            </div>
            <button
              data-element-id="mobile-app-tip-dismiss-button"
              onClick={() => {
                setShow(false);
                trackVercelEvent("tip_install_mobile_app_dismissed");
                setTimeout(() => {
                  setInstallMobileTipDismissed(true);
                }, 1000);
              }}
            >
              <CloseIcon className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </div>
          <div className="flex items-center justify-center gap-2 w-full">
            <img
              src="/assets/mobile-qr.webp"
              alt={i18n._("QR Code")}
              className="shrink-0 mx-auto h-24 w-24"
            />
            <div className="space-y-2">
              <div className="text-sm text-gray-800">
                <Trans id="Use TypingMind on your phone and sync your chats across devices. Install it by visiting this link on your phone or scanning the QR code." />
              </div>
              <div className="flex justify-between items-center bg-gray-100 rounded-lg px-4 py-2 gap-2 text-gray-800">
                <span>typingmind.com/mobile</span>
                <CopyContentButton content="https://www.typingmind.com/mobile" />
              </div>
            </div>
          </div>
        </div>
      </GetTheMobileAppCard>
    </Transition>
  );
}
