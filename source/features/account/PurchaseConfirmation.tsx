import {
  type ComponentProps,
  type Dispatch,
  type SetStateAction,
  useEffect,
  useRef,
  useState,
} from "react";

import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { sleep } from "../../shared/utils/sleep.ts";
import { sorrySomethingWentWrongMessage } from "../../shared/constants/sorrySomethingWentWrongMessage.ts";
import { AB_LANDING_CTA_KEY, AB_PRICING_TIERS_KEY } from "../marketing/experimentKeys.ts";
import { readStoredAbVariant } from "../marketing/readStoredAbVariant.ts";
import { ThankYouLicenseNotFound } from "./ThankYouLicenseNotFound.tsx";
import ConfettiExplosion from "react-confetti-explosion";
import { trackVercelEvent } from "./accountHelpers.ts";
import { CheckCircleIcon } from "../../shared/icons/libraryIcons.ts";
import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { PaddleThankYouCopyLicenseKeyButton } from "./ui/PaddleThankYouCopyLicenseKeyButton.tsx";
import { UnderlineButton } from "../../shared/ui/common/UnderlineButton.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";

interface PurchaseActivationStatusProps {
  isLicenseActivated: boolean;
  isOpen: boolean;
  showConfetti: boolean;
  isLicenseKeyShown: boolean;
  responseData: any;
  setIsLicenseKeyShown: Dispatch<SetStateAction<boolean>>;
  setIsOpen: Dispatch<SetStateAction<boolean>>;
  onActivated: () => void;
  isLicenseNotFound: boolean;
  errorMessage: string;
  isLoading: boolean;
}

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
}: PurchaseActivationStatusProps) {
  if (isLicenseActivated)
    return (
      <div>
        {isOpen && showConfetti && (
          <div className="flex items-center justify-center z-[9999] relative">
            <ConfettiExplosion zIndex={9999} />
          </div>
        )}
        <div className="flex items-center justify-center gap-2 my-4">
          <CheckCircleIcon className="text-green-500 w-8 h-8" />
          <div className="text-lg font-semibold">
            <Trans id="Your license is activated" />
          </div>
        </div>
        {isLicenseKeyShown && responseData?.licenseKey ? (
          <div className="my-4">
            <div className="my-2">
              <Trans
                id="Here is your <0>License Key</0>:"
                components={{
                  0: <b />,
                }}
              />
            </div>
            <PaddleThankYouCopyLicenseKeyButton
              onClick={() => navigator.clipboard.writeText(responseData?.licenseKey)}
            >
              {responseData?.licenseKey}
            </PaddleThankYouCopyLicenseKeyButton>
          </div>
        ) : (
          <div className="text-center">
            <UnderlineButton
              data-element-id="paddle-thank-you-view-license-key-button"
              onClick={() => setIsLicenseKeyShown(true)}
            >
              <Trans id="View license key" />
            </UnderlineButton>
          </div>
        )}
        <div className="mt-4 text-center">
          <ActionButton
            data-element-id="paddle-thank-you-continue-button"
            onClick={() => {
              setIsOpen(false);
              onActivated();
            }}
            type="submit"
            className="gap-2"
          >
            <span>→</span>
            <span>
              <Trans id="Get Started" />
            </span>
          </ActionButton>
        </div>
      </div>
    );
  if (isLicenseNotFound) return <ThankYouLicenseNotFound onClose={() => setIsOpen(false)} />;
  if (errorMessage)
    return (
      <div role="alert" className="text-center text-red-500">
        {errorMessage}
      </div>
    );
  if (isLoading || !responseData) return null;
  return (
    <div>
      <div className="my-4">
        <div className="my-2">
          <Trans
            id="Here is your <0>License Key</0>:"
            components={{
              0: <b />,
            }}
          />
        </div>
        <PaddleThankYouCopyLicenseKeyButton
          onClick={() => navigator.clipboard.writeText(responseData?.licenseKey)}
        >
          {responseData?.licenseKey}
        </PaddleThankYouCopyLicenseKeyButton>
      </div>
      <div className="mt-4 text-center">
        <ActionButton
          data-element-id="paddle-thank-you-continue-button"
          onClick={() => {
            setIsOpen(false);
            onActivated();
          }}
          type="submit"
          className="gap-2"
        >
          <span>→</span>
          <span>
            <Trans id="Continue" />
          </span>
        </ActionButton>
      </div>
    </div>
  );
}

interface PurchaseConfirmationProps {
  verifyLicenseKey: (licenseKey: string) => Promise<boolean | undefined>;
  onActivated: () => void;
  licenseVerified?: boolean | null | undefined;
}

export function PurchaseConfirmation({ verifyLicenseKey, onActivated }: PurchaseConfirmationProps) {
  const { i18n } = useLingui();
  const [isOpen, setIsOpen] = useState(false);
  const [showConfetti, setShowConfetti] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [isLicenseNotFound, setIsLicenseNotFound] = useState(false);
  const [responseData, setResponseData] = useState<any>(null);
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
  (useMountEffect as any)(() => {
    const paddleTransactionId = new URLSearchParams(window.location.search).get(
      "paddle_transaction_id",
    );
    if (paddleTransactionId) {
      loadPurchase(paddleTransactionId);
      setIsOpen(true);
    }
  }, []);
  const loadPurchase = async (paddleTransactionID: string) => {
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
      if (response!.status === 404) {
        setIsLicenseNotFound(true);
        setIsLoading(false);
        return;
      }
      if (response!.status >= 400) {
        const responseData = await response!.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(sorrySomethingWentWrongMessage),
        );
        setIsLoading(false);
        return;
      }
      if (!response!.ok) {
        setErrorMessage(i18n._(sorrySomethingWentWrongMessage));
        setIsLoading(false);
        return;
      }
      const responseData = await response!.json();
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
  const activateLicense = async (licenseKey: string) => {
    if (await verifyLicenseKey(licenseKey)) {
      setIsLicenseActivated(true);
      setShowConfetti(true);
    } else setErrorMessage(CoreI18n._("Sorry, that license key is invalid."));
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
      <h2 className="text-center text-xl font-bold relative">
        <Trans id="Thank you for your purchase! 🎉" />
      </h2>
      <div className="my-2">
        {isLicenseNotFound ? null : (
          <div className="my-2 text-center">
            <Trans
              id="The <0>License Key</0> and a <1>Receipt</1> has been sent to your email."
              components={{
                0: <b />,
                1: <b />,
              }}
            />
          </div>
        )}
        <div className="text-center flex items-center justify-center gap-2">
          {isLoading ? (
            <div
              className="flex items-center justify-center h-16"
              role="status"
              aria-label={CoreI18n._("Loading")}
            >
              <LoadingSpinner />
            </div>
          ) : responseData?.email ? (
            <PurchaseConfirmationColumn>
              <div className="font-medium text-lg">{responseData?.email}</div>
            </PurchaseConfirmationColumn>
          ) : null}
        </div>
      </div>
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

function PurchaseConfirmationColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 w-full p-2 rounded-md bg-gray-200 dark:bg-gray-700"
      {...props}
    />
  );
}
