import { UserGroupIcon } from "../icons/UserGroupIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { PricingPlanItem } from "./LicensePricingViews/PricingPlanItem.jsx";
import {
  useLicenseKey2,
  licensePlans,
  initializePaddle,
  messageAskSmK,
  AB_LANDING_CTA_KEY,
  readStoredAbVariant,
  AB_PRICING_TIERS_KEY,
  getOrAssignAbVariant,
  pricingLocaleMap,
  paidLicensePlans,
  discountPercentage,
  BrandLogo,
  ArrowDownIcon,
  customerReviews,
  licensePrice,
  pricingSections,
  PricingTooltip,
} from "../ChatPage.jsx";
import { capitalize } from "../ChatUtilities.jsx";
import {
  isOwnAppUrl,
  getNormalizedIndividualAppUrl,
  getBillingEnvironment,
} from "../state/RuntimeEnvironment.jsx";
import { trackVercelEvent } from "../Account.jsx";
import {
  captureAttributionFromUrl,
  getAttributionParams,
} from "../Localization.jsx";
import SharedEnvironment from "../state/SharedEnvironment.jsx";
import { useActivePromotion } from "../marketing/ActivePromotionHook.jsx";
import { getActivePromotion } from "../marketing/PromotionPricingRules.jsx";
import { useSiteLocale } from "../i18n/SiteLocaleHook.jsx";
import { useLingui, Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { captureException } from "@sentry/browser";
import { useEffect, useEffectEvent, useRef, useState } from "react";
import { UpgradeLicenseButton } from "./UpgradeLicenseButton.jsx";
import "./PricingSaleHeadlinePanel.jsx";
import { PromotionCountdown } from "./PromotionCountdown.jsx";
import "./PlansRenderBuyButton.jsx";
import { ReviewRatings } from "./ReviewRatings.jsx";
import { TestimonialCard } from "./TestimonialCard.jsx";
import { LicenseCostComparison } from "./LicenseCostComparison.jsx";
import { ApiKeyIcon } from "./ApiKeyIcon.jsx";
import { FrequentlyAskedQuestions } from "./ShowTitleView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { WrappingRow } from "../components/ui/WrappingRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { DialogHeading } from "../components/ui/DialogHeading.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { InlineRow } from "../components/ui/InlineRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { StrongText } from "../components/common/StrongText.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Anchor } from "../components/ui/Anchor.jsx";
import { Box } from "../components/ui/Box.jsx";
export function LicensePricing({
  onChangeLicenseKey,
  licensePayload,
  showBranding = true,
}) {
  const { i18n, _ } = useLingui();
  const { localizeHref, rememberPageLocale } = useSiteLocale();
  const [licenseKey, setLicenseKey] = useLicenseKey2("");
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
      window.alert(CoreI18n._(messageAskSmK));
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
    const decodeURIComponentResult2 =
      decodeURIComponentResult || storedReferralCode || null;
    const storedAbVariant = readStoredAbVariant(AB_LANDING_CTA_KEY);
    const storedAbVariant2 = readStoredAbVariant(AB_PRICING_TIERS_KEY);
    const customData = {
      ...(decodeURIComponentResult2
        ? {
            tmReferralCode: decodeURIComponentResult2,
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
        <Stack
          as="section"
          textAlign="center"
          space="2"
          borderBottom
          className="border-slate-900/10"
          pb="12"
          pt="8"
          extraClassName="border-dashed dark:border-white/10"
        >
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
              <LinkButton
                data-element-id="pricing-change-license-key-button"
                onClick={onChangeLicenseKey}
                variant="linkSoft"
                weight="semibold"
                transition="all"
                className="inline-block"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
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
        </Stack>
      ) : (
        <PricingPlanItem
          showBranding={showBranding}
          callback={_}
          promotion={ActivePromotionHookResult}
          mapped={mapped}
          i18n={i18n}
          activePromotion={activePromotion}
          handleRememberPageLocale={handleRememberPageLocale}
          onChangeLicenseKey={onChangeLicenseKey}
          value3={isPlansExpanded}
          m={setIsPlansExpanded}
        />
      )}
      <Stack
        as="section"
        mt="12"
        position="relative"
        className="-mx-4 sm:-mx-6"
        overflow="hidden"
      >
        <div
          className="absolute inset-0 bg-[url('/assets/landing-page/hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:hidden"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-[url('/assets/marketing/dark-hero-bg.webp')] bg-cover bg-center -scale-y-100 dark:block hidden"
          aria-hidden="true"
        />
        <Column position="relative" px="6" gap="8">
          <DialogHeading scale="xl2" className="sm:text-3xl">
            <Trans id="fq0Gc0" /* Loved by 20,641+ happy customers */ />
            <Text inlineBlock>
              <Trans id="jkbHit" /* around the world */ />
            </Text>
          </DialogHeading>
          <ReviewRatings />
          <Stack mx="auto" fullWidth minZero className="flow-root">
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
              <Row
                mt="4"
                position="relative"
                layer="10"
                justify="center"
                align="none"
              >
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
              </Row>
            ) : null}
          </Stack>
        </Column>
      </Stack>
      <section>
        <LicenseCostComparison />
      </section>
      <Stack as="section" mt="24" space="8">
        <Heading
          className="sm:text-center"
          layout="start"
          scale="xl3"
          extraClassName="sm:text-4xl"
          weight="semibold"
        >
          <Trans id="ZR-NTl" /* More ways to buy */ />
        </Heading>
        <Column gap="4">
          <ResponsiveGrid
            columns="[1fr_auto]"
            gap={{
              sm: 4,
            }}
            gapX={3}
            gapY={3}
            className="p-4 border border-slate-900/10 dark:border-white/10 rounded-2xl items-center sm:flex sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="contents sm:block sm:space-y-2">
              <Column gap="2">
                <ApiKeyIcon className="w-5 h-5 text-green-600 dark:text-green-400" />
                <Heading
                  level={3}
                  scale="lg"
                  className="sm:text-xl"
                  weight="semibold"
                  nowrap
                  extraClassName="sm:whitespace-normal"
                >
                  <Trans id="HttmMg" /* Bulk license */ />
                </Heading>
              </Column>
              <Box
                tone="bodyLight"
                textSize="sm"
                className="col-span-2 row-start-2 sm:col-auto sm:row-auto"
              >
                <Trans
                  id="9IfllE"
                  /* A shared License Key for up to <0>10 users</0> on 50 different devices. Comes with <1>Prem... */ components={{
                    0: <StrongText />,
                    1: <StrongText />,
                    2: <StrongText />,
                  }}
                />
              </Box>
            </div>
            <div className="contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end">
              <WrappingRow
                className="col-start-2 row-start-1 sm:col-auto sm:row-auto"
                align="center"
                justify="end"
                gapX="1.5"
                gapY="1"
              >
                <Text
                  tone="white"
                  scale="fine"
                  weight="semibold"
                  noShrink
                  nowrap
                  rounded="full"
                  px="1.5"
                  py="0.5"
                  border
                  className="bg-gradient-to-r from-pink-500 to-pink-600 sm:text-xs border-pink-400"
                >
                  -{discountPercentage(licensePrice)}
                  {"% "}
                  <Trans id="Bdtwnw" /* off */ />
                </Text>
                <Text scale="xl3" weight="bold">
                  ${licensePrice.price}
                </Text>
                <Text
                  position="relative"
                  scale="base"
                  weight="medium"
                  tone="bodyLight"
                >
                  ${licensePrice.originalPrice}
                  <span className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200" />
                </Text>
              </WrappingRow>
              <ThemedButton
                data-element-id="pricing-bulk-license-buy-button"
                theme="blue"
                fullWidth
                className="col-span-2 row-start-3 sm:col-auto sm:row-auto sm:w-fit"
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
              </ThemedButton>
              <PromotionCountdown className="sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs" />
            </div>
          </ResponsiveGrid>
          <Column
            padding="4"
            bordered
            line="glass"
            rounded="2xl"
            responsiveRow
            align="start"
            extraClassName="sm:items-center"
            justify="between"
            gap="4"
          >
            <Stack space="2">
              <UserGroupIcon className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              <Heading
                level={3}
                scale="lg"
                className="sm:text-xl"
                weight="semibold"
              >
                {"TypingMind "}
                <Trans id="Ank_43" /* for Teams */ />
              </Heading>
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
            <Stack
              layout="column"
              align="start"
              gap="2"
              fullWidth
              alignSm="end"
              className="sm:max-w-[155px]"
            >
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
            </Stack>
          </Column>
        </Column>
      </Stack>
      <Column
        as="section"
        mt="24"
        tone="white"
        padding="4"
        paddingSm="10"
        gap="4"
        textAlign="center"
        rounded="3xl"
        extraClassName="bg-[url('/assets/landing-page/cta-bg.webp')] bg-cover bg-top"
      >
        <Heading
          level={3}
          layout="center"
          scale="xl"
          className="sm:text-2xl"
          weight="semibold"
        >
          <Trans id="h902gP" /* Continuously updated */ />
        </Heading>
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
      </Column>
      <Column as="section" mt="24" paddingSm="2" gap="8">
        <DialogHeading scale="xl3" className="sm:text-4xl">
          <Trans id="I8g_BK" /* Explore all features */ />
        </DialogHeading>
        <Box fullWidth gapX="10" className="columns-1 sm:columns-2">
          {pricingSections.map((pricingSection) => (
            <Stack
              mb="6"
              className="break-inside-avoid"
              cursor="default"
              textAlign="start"
              key={pricingSection.title.id}
            >
              <Heading
                level={3}
                className="pb-1"
                scale="xs"
                weight="semibold"
                tone="soft"
              >
                {i18n._(pricingSection.title)}
              </Heading>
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
                            <BrandLogo
                              name={logo.sprite}
                              alt={logo.alt}
                              className="block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"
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
            </Stack>
          ))}
        </Box>
        <Row justify="center" className="-mt-6" align="none">
          <Anchor
            data-element-id="pricing-feature-list-link"
            href="https://docs.typingmind.com/feature-list"
            target="_blank"
            tone="link"
            layout="row"
            weight="medium"
            gap="1"
            transition="all"
            align="center"
            w="fit"
            justify="center"
            underlineOnHover
            className="mx-auto"
          >
            <Trans id="EVqBJV" /* Explore all available features */ />
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </Anchor>
        </Row>
      </Column>
      <Stack mt="24">
        <FrequentlyAskedQuestions showTitle={true} />
      </Stack>
      <PricingTooltip />
    </Box>
  );
}
