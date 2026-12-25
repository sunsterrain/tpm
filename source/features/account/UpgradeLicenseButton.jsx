import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { useLicenseKey } from "./accountPreferences.js";
import { initializePaddle } from "@paddle/paddle-js";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
} from "../marketing/PromotionPricingRules.js";
import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../../services/browser/RuntimeEnvironment.js";
import SharedEnvironment from "../../services/api/SharedEnvironment.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { Box } from "../../shared/ui/Box.jsx";

export function UpgradeLicenseButton() {
  const { i18n, _ } = useLingui();
  const [licenseKey] = useLicenseKey("");
  const [isStartingUpgrade, setIsStartingUpgrade] = useState(false);
  const [errorMessage, setErrorMessage] = useState(null);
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
      if (response.status >= 400) {
        const responseData = await response.json();
        setErrorMessage(
          handleI18nMessage({
            i18n,
            message: responseData.userMessage,
          }) || i18n._(somethingWentWrongMessage),
        );
        setIsStartingUpgrade(false);
        return;
      }
      if (!response.ok) {
        setErrorMessage(i18n._(somethingWentWrongMessage));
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
          eventCallback: function (event) {
            if (event.name === "checkout.completed") {
              window.alert(
                _({
                  id: "AuQKQz" /* Thank you for upgrading! The Premium plan will be applied to your current license key with... */,
                }),
              );
            }
          },
        });
        if (!isOwnAppUrl(window.location.origin)) {
          const normalizedIndividualAppUrl = getNormalizedIndividualAppUrl();
          window.alert(
            _({
              id: "KSJ7kd" /* Checkout can only be opened from the official website. Please visit {appOrigin} to upgrade... */,
              values: {
                appOrigin: normalizedIndividualAppUrl,
              },
            }),
          );
          setIsStartingUpgrade(false);
          return;
        }
        const promotionUpgradePrice = getPromotionUpgradePrice({
          promotion: getActivePromotion(),
          plan: dataEntry.plan,
        });
        paddle.Checkout.open({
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
        text="sm"
      >
        <span>
          <Trans id="XZFk-E" /* Upgrade to Premium */ />
        </span>
        {isStartingUpgrade ? <LoadingSpinner /> : <ArrowRightIcon className="w-4 h-4" />}
      </ThemedButton>
      {errorMessage && (
        <Box tone="danger" textSize="sm">
          {errorMessage}
        </Box>
      )}
    </div>
  );
}
