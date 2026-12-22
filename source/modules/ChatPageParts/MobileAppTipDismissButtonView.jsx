import { CopyContentButton } from "../ui/CopyContentButton.jsx";
import { CloseIcon } from "../icons/CloseIcon.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import * as React from "react";
import { useInstallMobileTipDismissed } from "../ChatPage.jsx";
import { trackVercelEvent } from "../Account.jsx";
import {
  countUserChats,
  isWideViewport,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { useServerHostConfig } from "../state/ServerHostConfigContext.jsx";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../components/ui/Stack.jsx";
export function MobileAppTipDismissButtonView({ requestShowTip }) {
  let [show, setShow] = React.useState(false),
    [installMobileTipDismissed, setInstallMobileTipDismissed] =
      useInstallMobileTipDismissed(false),
    serverHostConfig = useServerHostConfig(),
    managed = serverHostConfig.managed && !serverHostConfig.allowUserAPIKey;
  MountEffectHook(() => {
    callback();
  });
  let callback = async () => {
    installMobileTipDismissed ||
      managed ||
      (await countUserChats()) < 2 ||
      (isWideViewport() &&
        setTimeout(() => {
          if (requestShowTip("TIP_INSTALL_MOBILE_APP")) {
            trackVercelEvent("tip_install_mobile_app_shown");
            setShow(true);
          }
        }, 15e3));
  };
  return installMobileTipDismissed || managed ? null : (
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
          <Stack layout="row" align="center" justify="between" mb="2">
            <div className="font-semibold text-gray-800">
              <Trans id="eWFzVe" />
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
          </Stack>
          <Stack layout="row" align="center" justify="center" gap="2" fullWidth>
            <img
              src="/assets/mobile-qr.webp"
              alt={i18n._({
                id: "toutGW",
              })}
              className="w-24 h-24 mx-auto shrink-0"
            />
            <Stack space="2">
              <div className="text-sm text-gray-800">
                <Trans id="VIBRY9" />
              </div>
              <Stack
                className="bg-gray-100"
                rounded="lg"
                px="4"
                py="2"
                layout="row"
                align="center"
                justify="between"
                gap="2"
                extraClassName="text-gray-800"
              >
                <span>typingmind.com/mobile</span>
                <CopyContentButton content="https://www.typingmind.com/mobile" />
              </Stack>
            </Stack>
          </Stack>
        </div>
      </div>
    </Transition>
  );
}
