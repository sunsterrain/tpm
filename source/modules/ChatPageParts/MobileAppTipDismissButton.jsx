import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import { useState } from "react";
import { useInstallMobileTipDismissed } from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import { countUserChats, isWideViewport } from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function MobileAppTipDismissButton({ requestShowTip }) {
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
      }, 15e3);
    }
  };
  if (installMobileTipDismissed || managed) return null;
  return (
    <Transition show={show}>
      <div
        className={joinClassNames(
          "transition duration-300",
          "fixed bottom-10 end-10 bg-white p-4 rounded-xl shadow-lg border border-gray-200 z-[100] max-w-md",
          "data-[closed]:opacity-0",
          "data-[enter]:data-[closed]:translate-y-[calc(100%+100px)]",
          "data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]",
        )}
      >
        <div className={""}>
          <SplitRow mb="2">
            <div className="font-semibold text-gray-800">
              <Trans id="eWFzVe" /* Get the mobile app! */ />
            </div>
            <button
              data-element-id="mobile-app-tip-dismiss-button"
              onClick={() => {
                setShow(false);
                trackVercelEvent("tip_install_mobile_app_dismissed");
                setTimeout(() => {
                  setInstallMobileTipDismissed(true);
                }, 1e3);
              }}
            >
              <CloseIcon className="w-5 h-5 text-gray-500 hover:text-gray-700" />
            </button>
          </SplitRow>
          <CenteredRow gap="2" fullWidth>
            <img
              src="/assets/mobile-qr.webp"
              alt={i18n._({
                id: "toutGW" /* QR Code */,
              })}
              className="w-24 h-24 mx-auto shrink-0"
            />
            <Stack space="2">
              <div className="text-sm text-gray-800">
                <Trans
                  id="VIBRY9" /* Use TypingMind on your phone and sync your chats across devices. Install it by visiting th... */
                />
              </div>
              <SplitRow
                className="bg-gray-100"
                rounded="lg"
                px="4"
                py="2"
                gap="2"
                extraClassName="text-gray-800"
              >
                <span>typingmind.com/mobile</span>
                <CopyContentButton content="https://www.typingmind.com/mobile" />
              </SplitRow>
            </Stack>
          </CenteredRow>
        </div>
      </div>
    </Transition>
  );
}
