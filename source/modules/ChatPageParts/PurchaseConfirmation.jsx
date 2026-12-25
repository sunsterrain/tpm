import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { useMountEffect } from "../ui/MountEffectHook.jsx";
import {
  sleep,
  messageUuSE9q,
  AB_LANDING_CTA_KEY,
  readStoredAbVariant,
  AB_PRICING_TIERS_KEY,
  ConfettiExplosion,
  ThankYouLicenseNotFound,
} from "../ChatPage.jsx";
import { CheckCircleIcon, trackVercelEvent } from "../Account.jsx";
import { AppDialog } from "../Dialog.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredActions } from "../components/ui/CenteredActions.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { PaddleThankYouCopyLicenseKeyButton } from "../components/common/PaddleThankYouCopyLicenseKeyButton.jsx";
import { UnderlineButton } from "../components/common/UnderlineButton.jsx";
import { ActionButton } from "../components/ui/ActionButton.jsx";
export function PurchaseConfirmation({ verifyLicenseKey, onActivated }) {
  const { i18n } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [text, setText] = useState("");
  const [isLicenseNotFound, setIsLicenseNotFound] = useState(false);
  const [state, setState] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLicenseActivated, setIsLicenseActivated] = useState(false);
  const [isLicenseKeyShown, setIsLicenseKeyShown] = useState(false);
  const ref = useRef(false);
  useEffect(() => {
    ref.current = false;
    return () => {
      ref.current = true;
    };
  }, []);
  useMountEffect(() => {
    const paddleTransactionId = new URLSearchParams(window.location.search).get(
      "paddle_transaction_id",
    );
    if (paddleTransactionId) {
      loadPurchase(paddleTransactionId);
      setIsOpen(true);
    }
  }, []);
  const loadPurchase = async (paddleTransactionID) => {
    setIsLoading(true);
    setText("");
    setIsLicenseNotFound(false);
    try {
      let response = null;
      for (let index = 1; index <= 20; index++) {
        response = await fetch("/api/paddle-order-info", {
          body: JSON.stringify({
            paddleTransactionID,
          }),
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
        });
        if (ref.current) return;
        const matches = response.status === 404;
        const matches2 = index === 20;
        if (!matches || matches2) break;
        await sleep(3e3);
        if (ref.current) return;
      }
      if (response.status === 404) {
        setIsLicenseNotFound(true);
        setIsLoading(false);
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setText(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(messageUuSE9q),
        );
        setIsLoading(false);
        return;
      }
      if (!response.ok) {
        setText(i18n._(messageUuSE9q));
        setIsLoading(false);
        return;
      }
      const responseData = await response.json();
      if (responseData.licenseKey) {
        await activateLicense(responseData.licenseKey);
      }
      setState(responseData);
    } catch (error) {
      setText(i18n._(messageUuSE9q));
      console.error(error);
    }
    setIsLoading(false);
  };
  const activateLicense = async (licenseKey) => {
    if (await verifyLicenseKey(licenseKey)) {
      setIsLicenseActivated(true);
      setShowConfetti(true);
    } else
      setText(
        CoreI18n._({
          id: "lYgpBY" /* Sorry, that license key is invalid. */,
        }),
      );
  };
  useEffect(() => {
    if (state) {
      trackVercelEvent("license-purchased", {
        [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
        [AB_PRICING_TIERS_KEY]: readStoredAbVariant(AB_PRICING_TIERS_KEY),
      });
    }
  }, [state]);
  return (
    <AppDialog
      data-element-id="paddle-thank-you-dialog"
      wide={true}
      open={isOpen}
      setOpen={() => {}}
      showCloseButton={false}
    >
      <DialogHeading weight="bold" position="relative">
        <Trans id="V5NyVB" /* Thank you for your purchase! 🎉 */ />
      </DialogHeading>
      <Stack my="2">
        {isLicenseNotFound ? null : (
          <Stack my="2" textAlign="center">
            <Trans
              id="-PVlCU"
              /* The <0>License Key</0> and a <1>Receipt</1> has been sent to your email. */ components={{
                0: <b />,
                1: <b />,
              }}
            />
          </Stack>
        )}
        <CenteredActions gap="2">
          {isLoading ? (
            <Stack
              role="status"
              aria-label={CoreI18n._({
                id: "yQE2r9" /* Loading */,
              })}
              layout="row"
              align="center"
              justify="center"
              className="h-16"
            >
              <LoadingSpinner />
            </Stack>
          ) : state?.email ? (
            <Stack
              layout="column"
              align="center"
              justify="center"
              gap="2"
              fullWidth
              padding="2"
              rounded="md"
              className="bg-gray-200 dark:bg-gray-700"
            >
              <Stack weight="medium" textSize="lg">
                {state?.email}
              </Stack>
            </Stack>
          ) : null}
        </CenteredActions>
      </Stack>
      {isLicenseActivated ? (
        <div>
          {isOpen && showConfetti && (
            <CenteredRow className="z-[9999]" position="relative">
              <ConfettiExplosion zIndex={9999} />
            </CenteredRow>
          )}
          <CenteredRow gap="2" my="4">
            <CheckCircleIcon className="text-green-500 w-8 h-8" />
            <Stack textSize="lg" weight="semibold">
              <Trans id="PnL_Iu" /* Your license is activated */ />
            </Stack>
          </CenteredRow>
          {isLicenseKeyShown && state?.licenseKey ? (
            <Stack my="4">
              <Stack my="2">
                <Trans
                  id="WW8EoW"
                  /* Here is your <0>License Key</0>: */ components={{
                    0: <b />,
                  }}
                />
              </Stack>
              <PaddleThankYouCopyLicenseKeyButton
                onClick={() => navigator.clipboard.writeText(state?.licenseKey)}
              >
                {state?.licenseKey}
              </PaddleThankYouCopyLicenseKeyButton>
            </Stack>
          ) : (
            <Stack textAlign="center">
              <UnderlineButton
                data-element-id="paddle-thank-you-view-license-key-button"
                onClick={() => setIsLicenseKeyShown(true)}
              >
                <Trans id="P9hq9D" /* View license key */ />
              </UnderlineButton>
            </Stack>
          )}
          <Stack mt="4" textAlign="center">
            <ActionButton
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                setIsOpen(false);
                onActivated();
              }}
              type="submit"
              gap="2"
            >
              <span>→</span>
              <span>
                <Trans id="c3b0B0" /* Get Started */ />
              </span>
            </ActionButton>
          </Stack>
        </div>
      ) : isLicenseNotFound ? (
        <ThankYouLicenseNotFound onClose={() => setIsOpen(false)} />
      ) : text ? (
        <div role="alert" className="text-center text-red-500">
          {text}
        </div>
      ) : isLoading || !state ? null : (
        <div>
          <Stack my="4">
            <Stack my="2">
              <Trans
                id="WW8EoW"
                /* Here is your <0>License Key</0>: */ components={{
                  0: <b />,
                }}
              />
            </Stack>
            <PaddleThankYouCopyLicenseKeyButton
              onClick={() => navigator.clipboard.writeText(state?.licenseKey)}
            >
              {state?.licenseKey}
            </PaddleThankYouCopyLicenseKeyButton>
          </Stack>
          <Stack mt="4" textAlign="center">
            <ActionButton
              data-element-id="paddle-thank-you-continue-button"
              onClick={() => {
                setIsOpen(false);
                onActivated();
              }}
              type="submit"
              gap="2"
            >
              <span>→</span>
              <span>
                <Trans id="xGVfLh" /* Continue */ />
              </span>
            </ActionButton>
          </Stack>
        </div>
      )}
    </AppDialog>
  );
}
