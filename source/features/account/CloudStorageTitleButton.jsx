import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { CloudFilledIcon } from "../../shared/icons/CloudFilledIcon.jsx";
import { somethingWentWrongMessage } from "../../shared/constants/errorMessages.js";
import { RocketIcon } from "./AccountIconsAndCards.jsx";
import {
  cloudPlanIsBilledThroughStripeMessage,
  stripeCloudPlanEndsAtEndMessage,
  resolveI18nLocale,
} from "./accountHelpers.js";
import { handleI18nMessage } from "../../i18n/ApiErrorTranslations.js";
import { resolveApiOrigin } from "../../services/api/appUrls.js";
import { useLingui, Trans } from "@lingui/react";
import Cookies from "js-cookie";
import { i18n as CoreI18n } from "@lingui/core";
import { useState } from "react";
import { Column } from "../../shared/ui/Column.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { FeatureItem } from "../../shared/ui/blocks/FeatureItem.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { RoundIconSlot } from "../../shared/ui/text/RoundIconSlot.jsx";
import { SettingsSectionSummaryLine } from "../../shared/ui/text/SettingsSectionSummaryLine.jsx";
import { SummaryChevron } from "../../shared/ui/icons/SummaryChevron.jsx";
import {
  CloudStorageBuyButton,
  CloudStoragePlanCheckbox,
  CloudStoragePlanItem,
  CloudStorageShowMoreButton,
  CloudStorageTitle,
  CurrentPlanCheck,
  FairUseBandwidthIncludedUpgraCard,
  PlanFeatureCheck,
  RecommendedText,
  StorageBalanceText,
  StorageUpgradeDetails,
  TypingMindCloudColumn,
} from "./CloudStorageTitleButtonElements.jsx";

export function CloudStorageTitleButton({ showExpandControl = true }) {
  const { i18n } = useLingui();
  const [storage, setStorage] = useState("YEARLY");
  const [isDisabled, setIsDisabled] = useState(false);
  const [balanceText, setBalanceText] = useState("");
  const [isShowingAll, setIsShowingAll] = useState(false);
  const [isStorageUpgradeDetailsOpen, setIsStorageUpgradeDetailsOpen] =
    useState(!showExpandControl);
  const [usePaddle, setUsePaddle] = useState(true);
  const handleClick = async () => {
    setIsDisabled(true);
    setBalanceText("");
    try {
      const response = await fetch(
        resolveApiOrigin() + "/api/cloud/storage/buy-more",
        {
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
        },
      );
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
            const localeDateString = date.toLocaleDateString(
              resolveI18nLocale(i18n),
              {
                dateStyle: "long",
              },
            );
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
        setIsDisabled(false);
        return;
      }
      if (!response.ok) {
        setBalanceText(i18n._(somethingWentWrongMessage));
        setIsDisabled(false);
        return;
      }
      const responseData = await response.json();
      if (!responseData || !responseData.url) {
        setBalanceText(i18n._(somethingWentWrongMessage));
        setIsDisabled(false);
        return;
      }
      window.location.href = responseData.url;
    } catch (error) {
      setBalanceText(i18n._(somethingWentWrongMessage));
      console.error(error);
    }
    setIsDisabled(false);
  };
  const columnNode = (
    <Column
      gap="5"
      mx={showExpandControl ? "4" : undefined}
      pb={showExpandControl ? "4" : undefined}
    >
      <TypingMindCloudColumn>
        <CloudStorageTitle
          data-element-id="cloud-storage-title-button"
          onClick={() => {
            window.__DEBUG_COUNTER = (window.__DEBUG_COUNTER || 0) + 1;
            if (window.__DEBUG_COUNTER >= 5) {
              setUsePaddle(false);
            }
          }}
        >
          <CloudFilledIcon className="w-8 h-8" />
          <span>TypingMind Cloud</span>
        </CloudStorageTitle>
        <Column gap="2">
          <FeatureItem>
            <Trans id="2UeFj9" /* Backup & sync data across devices */ />
          </FeatureItem>
          <FeatureItem>
            <Trans id="RQg3Qq" /* Knowledge base & embedding processing */ />
          </FeatureItem>
          <FeatureItem>
            <Trans id="bbwmyn" /* Simple license management via email */ />
          </FeatureItem>
        </Column>
      </TypingMindCloudColumn>
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={4}
      >
        {[
          {
            label: "YEARLY",
            description: CoreI18n._({
              id: "iLa0Nl" /* Pay yearly */,
            }),
            price: CoreI18n._({
              id: "qUKrre" /* ~$4.17/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "Cr26Zp" /* 1 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "Ez9A2E" /* Save $70, pay only $50/year */,
                }),
                isHighlighted: true,
              },
            ],
            isRecommended: true,
          },
          {
            label: "MONTHLY",
            description: CoreI18n._({
              id: "h_HI8S" /* Pay monthly */,
            }),
            price: CoreI18n._({
              id: "kuoc68" /* $10/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "Cr26Zp" /* 1 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "pyukhY" /* Pay monthly, cancel anytime */,
                }),
              },
            ],
          },
          {
            more: true,
            label: "5GB_YEARLY",
            description: CoreI18n._({
              id: "7OMvGl" /* 5GB yearly */,
            }),
            price: CoreI18n._({
              id: "xIwSdo" /* ~$8.33/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "u2SC_8" /* 5 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "2i9lFb" /* Save $140, pay only $100/year */,
                }),
                isHighlighted: true,
              },
            ],
          },
          {
            more: true,
            label: "5GB_MONTHLY",
            description: CoreI18n._({
              id: "XQkyui" /* 5GB monthly */,
            }),
            price: CoreI18n._({
              id: "RrmClc" /* $20/month */,
            }),
            features: [
              {
                name: CoreI18n._({
                  id: "u2SC_8" /* 5 GB fast sync storage */,
                }),
              },
              {
                name: CoreI18n._({
                  id: "pyukhY" /* Pay monthly, cancel anytime */,
                }),
              },
            ],
          },
        ]
          .filter((item) => !!isShowingAll || !item.more)
          .map((item) => (
            <CloudStoragePlanItem
              data-element-id="cloud-storage-plan-item"
              data-element-key={item.label}
              ringLine={item.label === storage ? "blue" : undefined}
              line={item.label === storage ? "blueStrong" : "slateGlass"}
              fill={item?.isRecommended ? "blueGlassStrong" : "glassStrong"}
              aria-selected={item.label === storage}
              key={item.label}
            >
              {item?.isRecommended ? (
                <RecommendedText>
                  <Trans id="WEYdDv" /* Recommended */ />
                </RecommendedText>
              ) : null}
              <RoundIconSlot
                box="5"
                position="absolute"
                className={joinClassNames(
                  "top-4 start-4 ring-1 ring-inset",
                  item.label === storage
                    ? "bg-blue-600 ring-blue-700 dark:bg-blue-400 dark:ring-blue-500"
                    : "bg-white ring-slate-400",
                )}
              >
                {item.label === storage ? <PlanFeatureCheck /> : null}
              </RoundIconSlot>
              <CloudStoragePlanCheckbox
                data-element-id="cloud-storage-plan-checkbox"
                type="radio"
                name="cloudStorage"
                checked={item.label === storage}
                value={item.label}
                onChange={(event) => {
                  setStorage(event.target.value);
                }}
              />
              <InlineRow ms="7" extraClassName="justify-between" gap="2">
                <Text weight="semibold">{item.description}</Text>
                <Text ms="auto" tone="body">
                  {item.price}
                </Text>
              </InlineRow>
              <Text flex column gap="2">
                {item.features.map((feature) => (
                  <InlineRow gap="2" key={feature.name}>
                    <CurrentPlanCheck />
                    <Text tone={feature.isHighlighted ? "positive" : "strong"}>
                      {feature.name}
                    </Text>
                  </InlineRow>
                ))}
              </Text>
            </CloudStoragePlanItem>
          ))}
      </ResponsiveGrid>
      <SplitRow className="flex-row" gap="2">
        {isShowingAll ? null : (
          <CloudStorageShowMoreButton
            data-element-id="cloud-storage-show-more-button"
            onClick={() => setIsShowingAll(true)}
          >
            <Trans id="i5gfd6" /* Need more storage? */ />
          </CloudStorageShowMoreButton>
        )}
        <CloudStorageBuyButton
          data-element-id="cloud-storage-buy-button"
          type="button"
          onClick={handleClick}
          disabled={isDisabled}
        >
          {isDisabled ? <LoadingSpinner /> : <RocketIcon className="w-4 h-4" />}
          <span>
            <Trans id="IURrEe" /* Upgrade now */ />
          </span>
        </CloudStorageBuyButton>
      </SplitRow>
      {balanceText ? (
        <StorageBalanceText role="alert">{balanceText}</StorageBalanceText>
      ) : null}
      <FairUseBandwidthIncludedUpgraCard>
        <Trans
          id="vVFBZQ"
          /* Fair use bandwidth included. Upgrade or cancel anytime. By making a purchase, you agree wi... */ components={{
            0: (
              <a
                data-element-id="cloud-storage-privacy-link"
                target="_blank"
                href="/privacy#typingmind-cloud"
              />
            ),
            1: <u />,
            2: (
              <a
                data-element-id="cloud-storage-terms-link"
                target="_blank"
                href="/terms#typingmind-cloud"
              />
            ),
            3: <u />,
          }}
        />
      </FairUseBandwidthIncludedUpgraCard>
    </Column>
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
