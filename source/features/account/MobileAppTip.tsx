import { Box } from "../../shared/ui/Box.tsx";
import { CopyContentButton } from "../../shared/ui/CopyContentButton.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useState } from "react";
import { useInstallMobileTipDismissed } from "../settings/appPreferences.ts";
import { trackVercelEvent } from "./accountHelpers.ts";
import { countUserChats } from "../chat/history/chatList.ts";
import { isWideViewport } from "../../shared/utils/browser.ts";
import { useServerHostConfig } from "../../services/api/serverHostConfig.ts";
import { Transition } from "@headlessui/react";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function GetTheMobileAppCard(props: StackProps) {
  return (
    <Box
      toast="slideUp"
      position="fixed"
      padding="4"
      rounded="xl"
      bordered
      line="light"
      fill="white"
      layer="100"
      shadow="lg"
      maxWidth="md"
      duration="300"
      {...props}
    />
  );
}

function TypingmindComMobileRow(props: ComponentProps<typeof SplitRow>) {
  return (
    <SplitRow
      fill="grayMist"
      rounded="lg"
      px="4"
      py="2"
      gap="2"
      extraClassName="text-gray-800"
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
      <GetTheMobileAppCard
        bottom="10"
        end="10"
        className="data-[leave]:data-[closed]:translate-y-[calc(100%+100px)]"
      >
        <div className={""}>
          <SplitRow mb="2">
            <Box weight="semibold" tone="gray-800">
              <Trans id="eWFzVe" /* Get the mobile app! */ />
            </Box>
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
              <CloseIcon size="5" className="text-gray-500 hover:text-gray-700" />
            </button>
          </SplitRow>
          <CenteredRow gap="2" fullWidth>
            <Box
              as="img"
              src="/assets/mobile-qr.webp"
              alt={i18n._({
                id: "toutGW" /* QR Code */,
              })}
              noShrink
              mx="auto"
              h="24"
              w="24"
            />
            <Stack space="2">
              <Box textSize="sm" tone="gray-800">
                <Trans
                  id="VIBRY9" /* Use TypingMind on your phone and sync your chats across devices. Install it by visiting th... */
                />
              </Box>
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
