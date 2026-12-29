import { type ComponentProps, useState } from "react";
import { fetchAsCloudUser } from "../../services/api/fetchAsCloudUser.ts";
import { CloudStoragePlanCard } from "./CloudStoragePlanCard.tsx";

import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.ts";

import {
  cloudPlanIsBilledThroughStripeMessage,
  stripeCloudPlanEndsAtEndMessage,
  resolveI18nLocale,
} from "./accountHelpers.ts";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.ts";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useLingui, Trans } from "@lingui/react";

import { SettingsSectionSummaryLine } from "./ui/SettingsSectionSummaryLine.tsx";
import { SummaryChevron } from "./ui/SummaryChevron.tsx";

export function CloudStoragePlans({ showExpandControl = true }: { showExpandControl?: boolean }) {
  const { i18n }: any = useLingui();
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
      const response = await fetchAsCloudUser(resolveApiOrigin() + "/api/cloud/storage/buy-more", {
        body: {
          storage,
          redirect: window.location.href,
          usePaddle,
        },
        method: "POST",
      });
      if (response.status >= 400) {
        const json = await response.json();
        const getUpgradeErrorMessage = (responseData: any) => {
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
            return i18n._(
              "Your Stripe Cloud plan ends on {stripeEndDate}. You can buy storage here after that.",
              {
                stripeEndDate: localeDateString,
              },
            );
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
  const planCard = (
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
      onToggle={(event: any) => setIsStorageUpgradeDetailsOpen(event.target.open)}
    >
      <SettingsSectionSummaryLine className="px-4 py-4">
        <span className="leading-none text-base font-medium">
          <Trans id="Storage Upgrade" />
        </span>
        <SummaryChevron />
      </SettingsSectionSummaryLine>
      {planCard}
    </StorageUpgradeDetails>
  ) : (
    planCard
  );
}

function StorageUpgradeDetails(props: ComponentProps<"details">) {
  return (
    <details
      className="no-marker group scroll-mt-20 gap-5 bg-slate-50 dark:bg-white/5 flex flex-col rounded-xl w-full"
      {...props}
    />
  );
}
