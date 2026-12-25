import { CopyContentButton } from "../../shared/ui/CopyContentButton.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useState } from "react";
import { useInstallMobileTipDismissed } from "../settings/appPreferences.js";
import { trackVercelEvent } from "./accountHelpers.js";
import { countUserChats } from "../chat/history/chatList.js";
import { isWideViewport } from "../../shared/utils/browser.js";
import { useServerHostConfig } from "../../application/ServerHostConfigContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import {
  GetTheMobileAppCard,
  TypingmindComMobileRow,
} from "./MobileAppTipDismissButtonElements.jsx";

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
      <GetTheMobileAppCard className="bottom-10 end-10 data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]">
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
              <TypingmindComMobileRow>
                <span>typingmind.com/mobile</span>
                <CopyContentButton content="https://www.typingmind.com/mobile" />
              </TypingmindComMobileRow>
            </Stack>
          </CenteredRow>
        </div>
      </GetTheMobileAppCard>
    </Transition>
  );
}
