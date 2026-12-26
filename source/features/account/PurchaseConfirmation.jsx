import { Box } from "../../shared/ui/Box.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { sleep } from "../../shared/utils/sleep.ts";
import { sorrySomethingWentWrongMessage } from "../../shared/constants/sorrySomethingWentWrongMessage.ts";
import { AB_LANDING_CTA_KEY, AB_PRICING_TIERS_KEY } from "../marketing/experimentKeys.ts";
import { readStoredAbVariant } from "../marketing/readStoredAbVariant.ts";
import { ThankYouLicenseNotFound } from "./ThankYouLicenseNotFound.jsx";
import ConfettiExplosion from "react-confetti-explosion";
import { trackVercelEvent } from "./accountHelpers.ts";
import { CheckCircleIcon } from "../../shared/icons/libraryIcons.ts";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { useEffect, useRef, useState } from "react";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredActions } from "../../shared/ui/CenteredActions.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { PaddleThankYouCopyLicenseKeyButton } from "./ui/PaddleThankYouCopyLicenseKeyButton.jsx";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.jsx";
import { ActionButton } from "../../shared/ui/ActionButton.jsx";
import { LoadingSection, PurchaseConfirmationColumn } from "./PurchaseConfirmationElements.jsx";

function PurchaseActivationStatus({
  isLicenseActivated,
  isOpen,
  showConfetti,
  isLicenseKeyShown,
  responseData,
  setIsLicenseKeyShown,
  setIsOpen,
  onActivated,
  isLicenseNotFound,
  errorMessage,
  isLoading,
}) {
  if (isLicenseActivated)
    return (
      <div>
        {isOpen && showConfetti && (
          <CenteredRow layer="9999" position="relative">
            <ConfettiExplosion zIndex={9999} />
          </CenteredRow>
        )}
        <CenteredRow gap="2" my="4">
          <CheckCircleIcon className="text-green-500 w-8 h-8" />
          <Stack textSize="lg" weight="semibold">
            <Trans id="PnL_Iu" /* Your license is activated */ />
          </Stack>
        </CenteredRow>
        {isLicenseKeyShown && responseData?.licenseKey ? (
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
              onClick={() => navigator.clipboard.writeText(responseData?.licenseKey)}
            >
              {responseData?.licenseKey}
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
    );
  if (isLicenseNotFound) return <ThankYouLicenseNotFound onClose={() => setIsOpen(false)} />;
  if (errorMessage)
    return (
      <Box role="alert" textAlign="center" tone="error">
        {errorMessage}
      </Box>
    );
  if (isLoading || !responseData) return null;
  return (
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
          onClick={() => navigator.clipboard.writeText(responseData?.licenseKey)}
        >
          {responseData?.licenseKey}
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
  );
}

export function PurchaseConfirmation({ verifyLicenseKey, onActivated }) {
  const { i18n } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLicenseNotFound, setIsLicenseNotFound] = useState(false);
  const [responseData, setResponseData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [isLicenseActivated, setIsLicenseActivated] = useState(false);
  const [isLicenseKeyShown, setIsLicenseKeyShown] = useState(false);
  const isCancelledRef = useRef(false);
  useEffect(() => {
    isCancelledRef.current = false;
    return () => {
      isCancelledRef.current = true;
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
    setErrorMessage("");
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
        if (isCancelledRef.current) return;
        const isNotReady = response.status === 404;
        const isLastAttempt = index === 20;
        if (!isNotReady || isLastAttempt) break;
        await sleep(3000);
        if (isCancelledRef.current) return;
      }
      if (response.status === 404) {
        setIsLicenseNotFound(true);
        setIsLoading(false);
        return;
      }
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(sorrySomethingWentWrongMessage),
        );
        setIsLoading(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(sorrySomethingWentWrongMessage));
        setIsLoading(false);
        return;
      }
      const responseData = await response.json();
      if (responseData.licenseKey) {
        await activateLicense(responseData.licenseKey);
      }
      setResponseData(responseData);
    } catch (error) {
      setErrorMessage(i18n._(sorrySomethingWentWrongMessage));
      console.error(error);
    }
    setIsLoading(false);
  };
  const activateLicense = async (licenseKey) => {
    if (await verifyLicenseKey(licenseKey)) {
      setIsLicenseActivated(true);
      setShowConfetti(true);
    } else
      setErrorMessage(
        CoreI18n._({
          id: "lYgpBY" /* Sorry, that license key is invalid. */,
        }),
      );
  };
  useEffect(() => {
    if (responseData) {
      trackVercelEvent("license-purchased", {
        [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
        [AB_PRICING_TIERS_KEY]: readStoredAbVariant(AB_PRICING_TIERS_KEY),
      });
    }
  }, [responseData]);
  return (
    <AppDialog
      data-element-id="paddle-thank-you-dialog"
      size="lg"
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
            <LoadingSection
              role="status"
              aria-label={CoreI18n._({
                id: "yQE2r9" /* Loading */,
              })}
            >
              <LoadingSpinner />
            </LoadingSection>
          ) : responseData?.email ? (
            <PurchaseConfirmationColumn>
              <Stack weight="medium" textSize="lg">
                {responseData?.email}
              </Stack>
            </PurchaseConfirmationColumn>
          ) : null}
        </CenteredActions>
      </Stack>
      <PurchaseActivationStatus
        isLicenseActivated={isLicenseActivated}
        isOpen={isOpen}
        showConfetti={showConfetti}
        isLicenseKeyShown={isLicenseKeyShown}
        responseData={responseData}
        setIsLicenseKeyShown={setIsLicenseKeyShown}
        setIsOpen={setIsOpen}
        onActivated={onActivated}
        isLicenseNotFound={isLicenseNotFound}
        errorMessage={errorMessage}
        isLoading={isLoading}
      />
    </AppDialog>
  );
}
