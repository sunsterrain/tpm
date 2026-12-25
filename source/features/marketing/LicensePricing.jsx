import { UserGroupIcon } from "../../shared/icons/UserGroupIcon.jsx";
import { ArrowRightIcon } from "../../shared/icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PricingPlanItem } from "./PricingPlanItem.jsx";
import { licensePlans } from "./licensePlans.jsx";
import { failedToLoadPaddleCheckoutMessage } from "../account/failedToLoadPaddleCheckoutMessage.js";
import { AB_LANDING_CTA_KEY, AB_PRICING_TIERS_KEY } from "./experimentKeys.js";
import { readStoredAbVariant } from "./readStoredAbVariant.js";
import { getOrAssignAbVariant } from "./getOrAssignAbVariant.js";
import { pricingLocaleMap } from "./pricingLocaleMap.js";
import { paidLicensePlans } from "./paidLicensePlans.js";
import { discountPercentage } from "./discountPercentage.js";
import { ArrowDownIcon } from "../../shared/icons/ArrowDownIcon.jsx";
import { licensePrice } from "./licensePrice.js";
import { PricingTooltip } from "./PricingTooltip.jsx";
import { customerReviews } from "./customerReviews.jsx";
import { useLicenseKey } from "../account/accountPreferences.js";
import { initializePaddle, pricingSections } from "../chat/ChatPage.jsx";
import { capitalize } from "../chat/conversation/messageText.js";
import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../../services/browser/RuntimeEnvironment.js";
import { trackVercelEvent } from "../account/accountHelpers.js";
import {
  captureAttributionFromUrl,
  getAttributionParams,
} from "../../i18n/Localization.js";
import SharedEnvironment from "../../services/api/SharedEnvironment.js";
import { useActivePromotion } from "./useActivePromotion.js";
import { getActivePromotion } from "./PromotionPricingRules.js";
import { useSiteLocale } from "../../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { UpgradeLicenseButton } from "../account/UpgradeLicenseButton.jsx";
import { ReviewRatings } from "./ReviewRatings.jsx";
import { TestimonialCard } from "./TestimonialCard.jsx";
import { LicenseCostComparison } from "./LicenseCostComparison.jsx";
import { ApiKeyIcon } from "../providers/ApiKeyIcon.jsx";
import { FrequentlyAskedQuestions } from "./FrequentlyAskedQuestions.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { StrongText } from "../../shared/ui/common/StrongText.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { PriceStrikeLine } from "../../shared/ui/text/PriceStrikeLine.jsx";
import { SmallArrowRight } from "../../shared/ui/icons/SmallArrowRight.jsx";
import {
  BulkLicenseGrid,
  BulkLicenseHeading,
  ContinuouslyUpdatedColumn,
  ContinuouslyUpdatedHeading,
  ExploreTeamsSection,
  ForTeamsColumn,
  ForTeamsHeading,
  LicenseDiscountRow,
  LicenseDiscountText,
  LovedBy20641HappyCustomersSection,
  MoreWaysToBuyHeading,
  OriginalPriceText,
  PricingBrandLogo,
  PricingBulkLicenseBuyButton,
  PricingChangeLicenseKeyButton,
  PricingCountdown,
  PricingDarkBackground,
  PricingFeatureColumns,
  PricingFeatureGroup,
  PricingFeatureHeading,
  PricingFeatureList,
  PricingLightBackground,
  SharedLicenseNote,
  ShowLessRow,
  ShowLessSection,
  UpgradeToPremiumSection,
  WrappingRowBox,
} from "./LicensePricingElements.jsx";

export function LicensePricing({
  onChangeLicenseKey,
  licensePayload,
  showBranding = true,
}) {
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const [licenseKey, setLicenseKey] = useLicenseKey("");
  const [isBuyingAnother, setIsBuyingAnother] = useState(false);
  const [isPlansExpanded, setIsPlansExpanded] = useState(false);
  const [x, setX] = useState(false);
  const ref = useRef(null);
  const activePromotion = getActivePromotion();
  const mapped = licensePlans.map((licensePlan) =>
    licensePlan.id === "premium"
      ? {
          ...licensePlan,
          ...activePromotion.premium,
        }
      : licensePlan,
  );
  const ActivePromotionHookResult = useActivePromotion();
  const initializeCheckout = async () => {
    try {
      ref.current = await initializePaddle({
        environment: getBillingEnvironment(),
        token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
        eventCallback: function (event) {
          if (event.name === "checkout.completed") {
            const transaction_id = event.data?.transaction_id;
            window.location.href = "/?paddle_transaction_id=" + transaction_id;
          }
        },
      });
    } catch (error) {
      window.alert(CoreI18n._(failedToLoadPaddleCheckoutMessage));
      console.error("Failed to load Paddle", error);
      captureException(error);
    }
  };
  const startCheckout = useEffectEvent(() => initializeCheckout());
  useEffect(() => {
    startCheckout();
    captureAttributionFromUrl();
    trackVercelEvent("show-pricing-page", {
      [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
      [AB_PRICING_TIERS_KEY]: getOrAssignAbVariant(AB_PRICING_TIERS_KEY),
    });
  }, []);
  const handleRememberPageLocale = (plan) => {
    let pricingLocaleMapEntry;
    if (!isOwnAppUrl(window.location.origin)) {
      window.location.href = `${getNormalizedIndividualAppUrl()}/buy`;
      return;
    }
    const match = document.cookie.match(/(?:^|;\s*)tm_referral=([^;]+)/);
    const decodeURIComponentResult = match
      ? decodeURIComponent(match[1])
      : null;
    const storedReferralCode = (() => {
      try {
        return window.localStorage.getItem("tmReferralCode") || null;
      } catch {
        return null;
      }
    })();
    const tmReferralCode =
      decodeURIComponentResult || storedReferralCode || null;
    const storedAbVariant = readStoredAbVariant(AB_LANDING_CTA_KEY);
    const storedAbVariant2 = readStoredAbVariant(AB_PRICING_TIERS_KEY);
    const customData = {
      ...(tmReferralCode
        ? {
            tmReferralCode,
          }
        : {}),
      ...getAttributionParams(),
      ...(storedAbVariant
        ? {
            [AB_LANDING_CTA_KEY]: storedAbVariant,
          }
        : {}),
      ...(storedAbVariant2
        ? {
            [AB_PRICING_TIERS_KEY]: storedAbVariant2,
          }
        : {}),
    };
    rememberPageLocale();
    ref.current?.Checkout.open({
      ...((pricingLocaleMapEntry = pricingLocaleMap[i18n.locale])
        ? {
            settings: {
              locale: pricingLocaleMapEntry,
            },
          }
        : {}),
      discountCode: plan.paddleDiscountCode,
      items: [
        {
          priceId: plan.paddlePriceID,
          quantity: 1,
        },
      ],
      ...(Object.keys(customData).length > 0
        ? {
            customData,
          }
        : {}),
    });
  };
  const isPaidLicensePlan = paidLicensePlans.includes(
    licensePayload?.payload?.plan,
  );
  return (
    <Box tone="strong" antialiased>
      {licenseKey && onChangeLicenseKey && !isBuyingAnother ? (
        <UpgradeToPremiumSection as="section">
          <Stack space="2" textSize="sm" textAlign="center">
            <Heading scale="xl3" className="sm:text-4xl" weight="semibold">
              {isPaidLicensePlan ? (
                <Trans id="XZFk-E" /* Upgrade to Premium */ />
              ) : (
                <Trans id="ivQI97" /* Thank you for your purchase */ />
              )}
            </Heading>
            <Box tone="bodyLight" spaceX="1">
              <Trans
                id="WQv9_K"
                /* Your license key is: <0>***{0}</0> */ values={{
                  0: licenseKey.slice(-4),
                }}
                components={{
                  0: <code />,
                }}
              />
              <PricingChangeLicenseKeyButton
                data-element-id="pricing-change-license-key-button"
                onClick={onChangeLicenseKey}
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </PricingChangeLicenseKeyButton>
            </Box>
          </Stack>
          {licensePayload ? (
            <Stack space="4">
              <div>
                <Trans
                  id="2LLYJB"
                  /* You are on the <0>{0}</0> plan */ values={{
                    0: capitalize(licensePayload?.payload?.plan || "?"),
                  }}
                  components={{
                    0: <b className="text-green-600 dark:text-green-400" />,
                  }}
                />
              </div>
              {isPaidLicensePlan ? (
                <UpgradeLicenseButton licensePayload={licensePayload} />
              ) : null}
            </Stack>
          ) : null}
          <ThemedButton
            data-element-id="buy-another-license-button"
            theme={isPaidLicensePlan ? "slate" : "blue"}
            onClick={() => {
              setIsBuyingAnother(true);
              setTimeout(() => {
                initializeCheckout();
              }, 500);
            }}
            text="sm"
          >
            <Trans id="FfwaxB" /* Buy another license */ />
            <ArrowRightIcon className="w-4 h-4" />
          </ThemedButton>
        </UpgradeToPremiumSection>
      ) : (
        <PricingPlanItem
          showBranding={showBranding}
          translate={_}
          promotion={ActivePromotionHookResult}
          mapped={mapped}
          i18n={i18n}
          activePromotion={activePromotion}
          handleRememberPageLocale={handleRememberPageLocale}
          onChangeLicenseKey={onChangeLicenseKey}
          isExpanded={isPlansExpanded}
          m={setIsPlansExpanded}
        />
      )}
      <LovedBy20641HappyCustomersSection as="section">
        <PricingLightBackground aria-hidden="true" />
        <PricingDarkBackground aria-hidden="true" />
        <Column position="relative" px="6" gap="8">
          <DialogHeading scale="xl2" className="sm:text-3xl">
            <Trans id="fq0Gc0" /* Loved by 20,641+ happy customers */ />
            <Text inlineBlock>
              <Trans id="jkbHit" /* around the world */ />
            </Text>
          </DialogHeading>
          <ReviewRatings />
          <ShowLessSection>
            <div
              className={joinClassNames(
                !x && customerReviews.length > 8
                  ? "max-h-[80rem] overflow-hidden [mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)] [-webkit-mask-image:linear-gradient(to_bottom,black_65%,transparent_100%)]"
                  : "",
                "relative z-10",
              )}
            >
              <div className="columns-1 sm:columns-2 gap-4">
                {(x ? customerReviews : customerReviews.slice(0, 10)).map(
                  (testimonial, index) => (
                    <TestimonialCard testimonial={testimonial} key={index} />
                  ),
                )}
              </div>
            </div>
            {customerReviews.length > 8 ? (
              <ShowLessRow>
                <ThemedButton
                  data-element-id="pricing-testimonials-toggle-button"
                  theme="transparent"
                  text="sm"
                  aria-expanded={x}
                  onClick={() => setX((wasExpanded) => !wasExpanded)}
                >
                  {x ? (
                    <Trans id="6lGV3K" /* Show less */ />
                  ) : (
                    <Trans id="EBL9TK" /* Show more reviews */ />
                  )}
                  <ArrowDownIcon
                    className={joinClassNames(
                      x ? "rotate-180" : "",
                      "w-4 h-4 transition-transform",
                    )}
                  />
                </ThemedButton>
              </ShowLessRow>
            ) : null}
          </ShowLessSection>
        </Column>
      </LovedBy20641HappyCustomersSection>
      <section>
        <LicenseCostComparison />
      </section>
      <Stack as="section" mt="24" space="8">
        <MoreWaysToBuyHeading>
          <Trans id="ZR-NTl" /* More ways to buy */ />
        </MoreWaysToBuyHeading>
        <Column gap="4">
          <BulkLicenseGrid
            gap={{
              sm: 4,
            }}
          >
            <div className="contents sm:block sm:space-y-2">
              <Column gap="2">
                <ApiKeyIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
                <BulkLicenseHeading>
                  <Trans id="HttmMg" /* Bulk license */ />
                </BulkLicenseHeading>
              </Column>
              <SharedLicenseNote>
                <Trans
                  id="9IfllE"
                  /* A shared License Key for up to <0>10 users</0> on 50 different devices. Comes with <1>Prem... */ components={{
                    0: <StrongText />,
                    1: <StrongText />,
                    2: <StrongText />,
                  }}
                />
              </SharedLicenseNote>
            </div>
            <WrappingRowBox>
              <LicenseDiscountRow>
                <LicenseDiscountText>
                  -{discountPercentage(licensePrice)}
                  {"% "}
                  <Trans id="Bdtwnw" /* off */ />
                </LicenseDiscountText>
                <Text scale="xl3" weight="bold">
                  ${licensePrice.price}
                </Text>
                <OriginalPriceText>
                  ${licensePrice.originalPrice}
                  <PriceStrikeLine />
                </OriginalPriceText>
              </LicenseDiscountRow>
              <PricingBulkLicenseBuyButton
                data-element-id="pricing-bulk-license-buy-button"
                theme="blue"
                fullWidth
                onClick={() => {
                  handleRememberPageLocale({
                    name: "Bulk License",
                    id: "bulk_license",
                    paddlePriceID:
                      SharedEnvironment.sharedEnv
                        .NEXT_PUBLIC_PADDLE_BULK_PRICE_ID,
                  });
                }}
              >
                <Trans id="HK09MK" /* Buy Bulk license */ />
              </PricingBulkLicenseBuyButton>
              <PricingCountdown />
            </WrappingRowBox>
          </BulkLicenseGrid>
          <ForTeamsColumn>
            <Stack space="2">
              <UserGroupIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <ForTeamsHeading>
                {"TypingMind "}
                <Trans id="Ank_43" /* for Teams */ />
              </ForTeamsHeading>
              <Box tone="bodyLight" textSize="sm">
                <Trans
                  id="Ix4ZTb"
                  /* A custom branded <0>private AI workspace</0> for your company, with all TypingMind feature... */ components={{
                    0: <StrongText />,
                    1: <StrongText />,
                  }}
                />
              </Box>
            </Stack>
            <ExploreTeamsSection>
              <ThemedButton
                data-element-id="pricing-custom-link"
                as="a"
                theme="slate"
                fullWidth
                href={localizeHref("https://custom.typingmind.com")}
                target="_blank"
              >
                <Trans id="DMAOgZ" /* Explore Teams */ />
              </ThemedButton>
            </ExploreTeamsSection>
          </ForTeamsColumn>
        </Column>
      </Stack>
      <ContinuouslyUpdatedColumn as="section">
        <ContinuouslyUpdatedHeading>
          <Trans id="h902gP" /* Continuously updated */ />
        </ContinuouslyUpdatedHeading>
        <Paragraph scale="sm" weight="medium">
          <Trans
            id="3-bTLm"
            /* We've shipped <0>100+</0> updates in the last 6 months. You'll never get left behind on ne... */ components={{
              0: <b />,
            }}
          />
        </Paragraph>
        <ThemedButton
          data-element-id="pricing-changelog-link"
          theme="white"
          text="sm"
          fitWidth
          mx="auto"
          target="_blank"
          as="a"
          href={localizeHref("https://www.typingmind.com/changelog")}
        >
          <Trans id="wSbUOV" /* View full changelog → */ />
        </ThemedButton>
      </ContinuouslyUpdatedColumn>
      <Column as="section" mt="24" paddingSm="2" gap="8">
        <DialogHeading scale="xl3" className="sm:text-4xl">
          <Trans id="I8g_BK" /* Explore all features */ />
        </DialogHeading>
        <PricingFeatureColumns>
          {pricingSections.map((pricingSection) => (
            <PricingFeatureGroup key={pricingSection.title.id}>
              <PricingFeatureHeading>
                {i18n._(pricingSection.title)}
              </PricingFeatureHeading>
              <ul>
                {pricingSection.items.map((PricingSectionItem) => (
                  <SplitRow as="li" py="1.5" key={PricingSectionItem.label.id}>
                    <Text scale="sm">{i18n._(PricingSectionItem.label)}</Text>
                    {PricingSectionItem.icons ? (
                      <InlineRow gap="1" noShrink>
                        {PricingSectionItem.icons.map((Icon, index) => (
                          <Icon
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                            width="100%"
                            height="100%"
                            key={index}
                          />
                        ))}
                      </InlineRow>
                    ) : PricingSectionItem.logos ? (
                      <InlineRow gap="1" noShrink>
                        {PricingSectionItem.logos.map((logo) =>
                          logo.icon ? (
                            <logo.icon
                              aria-hidden="true"
                              className="h-4 w-4 shrink-0 text-slate-600 dark:text-slate-300"
                              width="100%"
                              height="100%"
                              key={logo.alt}
                            />
                          ) : logo.flag ? (
                            <span title={i18n._(logo.alt)} key={logo.flag}>
                              {logo.flag}
                            </span>
                          ) : logo.text ? (
                            <span
                              className={joinClassNames(
                                logo.color,
                                "rounded px-1.5 py-[0.5px] text-[8px] font-semibold uppercase",
                              )}
                              key={logo.text}
                            >
                              {logo.text}
                            </span>
                          ) : (
                            <PricingBrandLogo
                              name={logo.sprite}
                              alt={logo.alt}
                              key={logo.alt}
                            />
                          ),
                        )}
                      </InlineRow>
                    ) : (
                      <PricingSectionItem.icon
                        aria-hidden="true"
                        className="h-4 w-4 shrink-0 text-slate-400 dark:text-slate-500"
                        width="100%"
                        height="100%"
                      />
                    )}
                  </SplitRow>
                ))}
              </ul>
            </PricingFeatureGroup>
          ))}
        </PricingFeatureColumns>
        <Row justify="center" className="-mt-6" align="none">
          <PricingFeatureList
            data-element-id="pricing-feature-list-link"
            href="https://docs.typingmind.com/feature-list"
            target="_blank"
          >
            <Trans id="EVqBJV" /* Explore all available features */ />
            <SmallArrowRight />
          </PricingFeatureList>
        </Row>
      </Column>
      <Stack mt="24">
        <FrequentlyAskedQuestions showTitle={true} />
      </Stack>
      <PricingTooltip />
    </Box>
  );
}
