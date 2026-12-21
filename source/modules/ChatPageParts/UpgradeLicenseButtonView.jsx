import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import {
  useLicenseKey,
  messageFWsBTs,
  initializePaddle,
} from "../ChatPage.jsx";
import {
  getPromotionUpgradePrice,
  getActivePromotion,
} from "../marketing/PromotionPricingRules.jsx";
import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
} from "../state/RuntimeEnvironment.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { getBillingEnvironment } from "../state/RuntimeEnvironment.jsx";
import { handleI18nMessage } from "../i18n/ApiErrorTranslations.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function UpgradeLicenseButtonView() {
  let { i18n, _: _ } = useLingui(),
    [licenseKey] = useLicenseKey(""),
    [isDisabled, setIsDisabled] = React.useState(false),
    [state, setState] = React.useState(null),
    handleClick = async () => {
      setIsDisabled(true);
      setState("");
      try {
        let response = await fetch("/api/upgrade-license", {
          body: JSON.stringify({
            key: licenseKey,
          }),
          headers: {
            "Content-Type": "application/json",
          },
          method: "POST",
        });
        if (response.status >= 400) {
          let data = await response.json();
          setState(
            handleI18nMessage({
              i18n,
              message: data.userMessage,
            }) || i18n._(messageFWsBTs),
          );
          setIsDisabled(false);
          return;
        }
        if (!response.ok) {
          setState(i18n._(messageFWsBTs));
          setIsDisabled(false);
          return;
        }
        let data2 = await response.json();
        if (
          "paddle" === data2.paymentProvider ||
          "migrate-from-stripe" === data2.paymentProvider
        ) {
          let initializePaddleResult = await initializePaddle({
            environment: getBillingEnvironment(),
            token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
            eventCallback: function (value) {
              "checkout.completed" === value.name &&
                window.alert(
                  _({
                    id: "AuQKQz",
                  }),
                );
            },
          });
          if (!isOwnAppUrl(window.location.origin)) {
            let normalizedIndividualAppUrl = getNormalizedIndividualAppUrl();
            window.alert(
              _({
                id: "KSJ7kd",
                values: {
                  appOrigin: normalizedIndividualAppUrl,
                },
              }),
            );
            setIsDisabled(false);
            return;
          }
          let promotionUpgradePrice = getPromotionUpgradePrice({
            promotion: getActivePromotion(),
            plan: data2.plan,
          });
          initializePaddleResult.Checkout.open({
            settings: {
              allowLogout: false,
            },
            customer: {
              id: data2.previousCustomerID,
            },
            items: [
              {
                priceId: data2.priceID,
                quantity: 1,
              },
            ],
            customData: {
              licenseKeyID: data2.licenseKeyID,
            },
            ...(promotionUpgradePrice
              ? {
                  discountCode: promotionUpgradePrice.paddleDiscountCode,
                }
              : {}),
          });
        } else if (data2.url) window.location.href = data2.url;
        else {
          setState(i18n._(messageFWsBTs));
          console.error("Unexpected response from server", data2);
        }
      } catch (error) {
        setState(i18n._(messageFWsBTs));
        console.error(error);
      }
      setIsDisabled(false);
    };
  return (
    <div>
      <ThemedButton
        data-element-id="upgrade-license-button"
        onClick={handleClick}
        disabled={isDisabled}
        className="!text-sm"
      >
        <span>
          <Trans id="XZFk-E" />
        </span>
        {isDisabled ? (
          <LoadingSpinner />
        ) : (
          <ArrowRightIcon className="w-4 h-4" />
        )}
      </ThemedButton>
      {state && (
        <div className="text-red-600 dark:text-red-400 text-sm">{state}</div>
      )}
    </div>
  );
}
