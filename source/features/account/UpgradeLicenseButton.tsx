import { getResponseError } from "../../services/api/responseError.ts";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";
import { useLicenseKey } from "./accountPreferences.ts";
import { initializePaddle } from "@paddle/paddle-js";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
} from "../marketing/PromotionPricingRules.ts";
import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../../services/browser/RuntimeEnvironment.ts";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";

export function UpgradeLicenseButton() {
  const { i18n, _: translate }: any = useLingui();
  const [licenseKey] = useLicenseKey("");
  const [isStartingUpgrade, setIsStartingUpgrade] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const startLicenseUpgrade = async () => {
    setIsStartingUpgrade(true);
    setErrorMessage("");
    try {
      const response = await fetch("/api/upgrade-license", {
        body: JSON.stringify({
          key: licenseKey,
        }),
        headers: {
          "Content-Type": "application/json",
        },
        method: "POST",
      });
      const responseError = await getResponseError({ i18n, response });
      if (responseError) {
        setErrorMessage(responseError);
        setIsStartingUpgrade(false);
        return;
      }
      const dataEntry = await response.json();
      if (
        dataEntry.paymentProvider === "paddle" ||
        dataEntry.paymentProvider === "migrate-from-stripe"
      ) {
        const paddle = await initializePaddle({
          environment: getBillingEnvironment(),
          token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
          eventCallback: function (event: any) {
            if (event.name === "checkout.completed") {
              window.alert(
                translate(
                  "Thank you for upgrading! The Premium plan will be applied to your current license key within a few minutes. Refresh the app to see your new plan. If you have any questions, please contact support@typingmind.com",
                ),
              );
            }
          },
        } as any);
        if (!isOwnAppUrl(window.location.origin)) {
          const normalizedIndividualAppUrl = getNormalizedIndividualAppUrl();
          window.alert(
            translate(
              "Checkout can only be opened from the official website. Please visit {appOrigin} to upgrade your license.",
              {
                appOrigin: normalizedIndividualAppUrl,
              },
            ),
          );
          setIsStartingUpgrade(false);
          return;
        }
        const promotionUpgradePrice = getPromotionUpgradePrice({
          promotion: getActivePromotion(),
          plan: dataEntry.plan,
        });
        paddle!.Checkout.open({
          settings: {
            allowLogout: false,
          },
          customer: {
            id: dataEntry.previousCustomerID,
          },
          items: [
            {
              priceId: dataEntry.priceID,
              quantity: 1,
            },
          ],
          customData: {
            licenseKeyID: dataEntry.licenseKeyID,
          },
          ...(promotionUpgradePrice
            ? {
                discountCode: promotionUpgradePrice.paddleDiscountCode,
              }
            : {}),
        });
      } else if (dataEntry.url) window.location.href = dataEntry.url;
      else {
        setErrorMessage(i18n._(somethingWentWrongMessage));
        console.error("Unexpected response from server", dataEntry);
      }
    } catch (error) {
      setErrorMessage(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsStartingUpgrade(false);
  };
  return (
    <div>
      <ThemedButton
        data-element-id="upgrade-license-button"
        onClick={startLicenseUpgrade}
        disabled={isStartingUpgrade}
        className="!text-sm"
      >
        <span>
          <Trans id="Upgrade to Premium" />
        </span>
        {isStartingUpgrade ? <LoadingSpinner /> : <ArrowRightIcon className="w-4 h-4" />}
      </ThemedButton>
      {errorMessage && <div className="text-red-600 dark:text-red-400 text-sm">{errorMessage}</div>}
    </div>
  );
}
