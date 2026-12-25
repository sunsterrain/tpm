import { CloudStoragePlanCard } from "./CloudStoragePlanCard.jsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";

import {
  cloudPlanIsBilledThroughStripeMessage,
  stripeCloudPlanEndsAtEndMessage,
  resolveI18nLocale,
} from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";

import { useState } from "react";

import { Text } from "../../shared/ui/Text.jsx";

import { SettingsSectionSummaryLine } from "./ui/SettingsSectionSummaryLine.jsx";
import { SummaryChevron } from "./ui/SummaryChevron.jsx";
import { StorageUpgradeDetails } from "./CloudStoragePlansElements.jsx";

export function CloudStoragePlans({ showExpandControl = true }) {
  const { i18n } = useLingui();
  const [storage, setStorage] = useState("YEARLY");
  const [isStartingCheckout, setIsStartingCheckout] = useState(false);
  const [balanceText, setBalanceText] = useState("");
  const [isShowingAll, setIsShowingAll] = useState(false);
  const [isStorageUpgradeDetailsOpen, setIsStorageUpgradeDetailsOpen] =
    useState(!showExpandControl);
  const [usePaddle, setUsePaddle] = useState(true);
  const startCheckout = async () => {
    setIsStartingCheckout(true);
    setBalanceText("");
    try {
      const response = await fetch(resolveApiOrigin() + "/api/cloud/storage/buy-more", {
        body: JSON.stringify({
          storage,
          redirect: window.location.href,
          usePaddle,
        }),
        headers: {
          "Content-Type": "application/json",
          Authorization: "Bearer " + Cookies.get("typingmindcloud_token"),
        },
        method: "POST",
      });
      if (response.status >= 400) {
        const json = await response.json();
        const getUpgradeErrorMessage = (responseData) => {
          if (responseData?.errorCode === "stripe_subscription_renewing")
            return i18n._(cloudPlanIsBilledThroughStripeMessage);
          if (responseData?.errorCode === "stripe_subscription_ending") {
            const date = responseData.stripeSubscriptionEndsAt
              ? new Date(responseData.stripeSubscriptionEndsAt)
              : null;
            if (!date || Number.isNaN(date.getTime()))
              return i18n._(stripeCloudPlanEndsAtEndMessage);
            const localeDateString = date.toLocaleDateString(resolveI18nLocale(i18n), {
              dateStyle: "long",
            });
            return i18n._({
              id: "KgVhl3" /* Your Stripe Cloud plan ends on {stripeEndDate}. You can buy storage here after that. */,
              values: {
                stripeEndDate: localeDateString,
              },
            });
          }
          return (
            handleI18nMessage({
              i18n,
              message: responseData?.userMessage,
            }) || i18n._(somethingWentWrongMessage)
          );
        };
        setBalanceText(getUpgradeErrorMessage(json));
        setIsStartingCheckout(false);
        return;
      }
      if (!response.ok) {
        setBalanceText(i18n._(somethingWentWrongMessage));
        setIsStartingCheckout(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setBalanceText(i18n._(somethingWentWrongMessage));
        setIsStartingCheckout(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setBalanceText(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsStartingCheckout(false);
  };
  const columnNode = (
    <CloudStoragePlanCard
      showExpandControl={showExpandControl}
      setUsePaddle={setUsePaddle}
      isShowingAll={isShowingAll}
      storage={storage}
      setStorage={setStorage}
      setIsShowingAll={setIsShowingAll}
      startCheckout={startCheckout}
      isStartingCheckout={isStartingCheckout}
      balanceText={balanceText}
    />
  );
  return showExpandControl ? (
    <StorageUpgradeDetails
      id="buy-more-cloud-storage"
      open={isStorageUpgradeDetailsOpen}
      onToggle={(event) => setIsStorageUpgradeDetailsOpen(event.target.open)}
    >
      <SettingsSectionSummaryLine px="4" py="4">
        <Text leading="none" scale="base" weight="medium">
          <Trans id="ZuDIxL" /* Storage Upgrade */ />
        </Text>
        <SummaryChevron />
      </SettingsSectionSummaryLine>
      {columnNode}
    </StorageUpgradeDetails>
  ) : (
    columnNode
  );
}
