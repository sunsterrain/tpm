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
  NameAltView,
  WidthHeightView3,
  customerReviews,
  licensePrice,
  pricingSections,
  PricingTooltip,
} from "../ChatPage.jsx";
import { capitalize, joinClassNames } from "../ChatUtilities.jsx";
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
import * as React from "react";
import { UpgradeLicenseButtonView } from "./UpgradeLicenseButtonView.jsx";
import "./PricingSaleHeadlinePanelView.jsx";
import { PromotionView } from "./PromotionView.jsx";
import "react/jsx-runtime";
import "./PlansRenderBuyButtonView.jsx";
import { ReviewRatings } from "./ReviewRatings.jsx";
import { TestimonialShowSourceView } from "./TestimonialShowSourceView.jsx";
import { LicenseCostComparison } from "./LicenseCostComparison.jsx";
import { ApiKeyIcon } from "./ApiKeyIcon.jsx";
import { ShowTitleView } from "./ShowTitleView.jsx";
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
export function LicensePricing({
  onChangeLicenseKey,
  licensePayload,
  showBranding = true,
}) {
  let { i18n, _: _ } = useLingui(),
    { localizeHref, rememberPageLocale } = useSiteLocale(),
    [licenseKey2, setLicenseKey2] = useLicenseKey2(""),
    [flag, setFlag] = React.useState(false),
    [flag2, setFlag2] = React.useState(false),
    [x, callback] = React.useState(false),
    ref = React.useRef(null),
    activePromotion = getActivePromotion(),
    mapped = licensePlans.map((licensePlan) =>
      licensePlan.id === "premium"
        ? {
            ...licensePlan,
            ...activePromotion.premium,
          }
        : licensePlan,
    ),
    ActivePromotionHookResult = useActivePromotion(),
    callback2 = async () => {
      try {
        ref.current = await initializePaddle({
          environment: getBillingEnvironment(),
          token: SharedEnvironment.sharedEnv.NEXT_PUBLIC_PADDLE_CLIENT_TOKEN,
          eventCallback: function (value) {
            if (value.name === "checkout.completed") {
              let transaction_id = value.data?.transaction_id;
              window.location.href =
                "/?paddle_transaction_id=" + transaction_id;
            }
          },
        });
      } catch (error) {
        window.alert(CoreI18n._(messageAskSmK));
        console.error("Failed to load Paddle", error);
        captureException(error);
      }
    },
    callback3 = React.useEffectEvent(() => callback2());
  React.useEffect(() => {
    callback3();
    captureAttributionFromUrl();
    trackVercelEvent("show-pricing-page", {
      [AB_LANDING_CTA_KEY]: readStoredAbVariant(AB_LANDING_CTA_KEY),
      [AB_PRICING_TIERS_KEY]: getOrAssignAbVariant(AB_PRICING_TIERS_KEY),
    });
  }, []);
  let callback4 = (value) => {
      let value2, pricingLocaleMapEntry;
      if (!isOwnAppUrl(window.location.origin)) {
        window.location.href = `${getNormalizedIndividualAppUrl()}/buy`;
        return;
      }
      let decodeURIComponentResult = (value2 = document.cookie.match(
          /(?:^|;\s*)tm_referral=([^;]+)/,
        ))
          ? decodeURIComponent(value2[1])
          : null,
        value3 = (() => {
          try {
            return window.localStorage.getItem("tmReferralCode") || null;
          } catch {
            return null;
          }
        })(),
        value4 = decodeURIComponentResult || value3 || null,
        storedAbVariant = readStoredAbVariant(AB_LANDING_CTA_KEY),
        storedAbVariant2 = readStoredAbVariant(AB_PRICING_TIERS_KEY),
        record = {
          ...(value4
            ? {
                tmReferralCode: value4,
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
        discountCode: value.paddleDiscountCode,
        items: [
          {
            priceId: value.paddlePriceID,
            quantity: 1,
          },
        ],
        ...(Object.keys(record).length > 0
          ? {
              customData: record,
            }
          : {}),
      });
    },
    value5 = paidLicensePlans.includes(licensePayload?.payload?.plan);
  return (
    <div className="text-slate-900 dark:text-white antialiased">
      {licenseKey2 && onChangeLicenseKey && !flag ? (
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
              {value5 ? <Trans id="XZFk-E" /> : <Trans id="ivQI97" />}
            </Heading>
            <div className="text-slate-600 dark:text-slate-300 space-x-1">
              <Trans
                id="WQv9_K"
                values={{
                  0: licenseKey2.slice(-4),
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
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            </div>
          </Stack>
          {licensePayload ? (
            <Stack space="4">
              <div>
                <Trans
                  id="2LLYJB"
                  values={{
                    0: capitalize(licensePayload?.payload?.plan || "?"),
                  }}
                  components={{
                    0: <b className="text-green-600 dark:text-green-400" />,
                  }}
                />
              </div>
              {value5 ? (
                <UpgradeLicenseButtonView licensePayload={licensePayload} />
              ) : null}
            </Stack>
          ) : null}
          <ThemedButton
            data-element-id="buy-another-license-button"
            theme={value5 ? "slate" : "blue"}
            onClick={() => {
              setFlag(true);
              setTimeout(() => {
                callback2();
              }, 500);
            }}
            className="!text-sm"
          >
            <Trans id="FfwaxB" />
            <ArrowRightIcon className="w-4 h-4" />
          </ThemedButton>
        </Stack>
      ) : (
        <PricingPlanItem
          showBranding={showBranding}
          n={_}
          w={ActivePromotionHookResult}
          v={mapped}
          i18n={i18n}
          j={activePromotion}
          N={callback4}
          onChangeLicenseKey={onChangeLicenseKey}
          u={flag2}
          m={setFlag2}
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
            <Trans id="fq0Gc0" />
            <Text inlineBlock>
              <Trans id="jkbHit" />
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
                  (item, index) => (
                    <TestimonialShowSourceView testimonial={item} key={index} />
                  ),
                )}
              </div>
            </div>
            {customerReviews.length > 8 ? (
              <Row
                mt="4"
                position="relative"
                className="z-10"
                justify="center"
                align="none"
              >
                <ThemedButton
                  data-element-id="pricing-testimonials-toggle-button"
                  theme="transparent"
                  className="!text-sm"
                  aria-expanded={x}
                  onClick={() => callback((value) => !value)}
                >
                  {x ? <Trans id="6lGV3K" /> : <Trans id="EBL9TK" />}
                  <WidthHeightView3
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
          <Trans id="ZR-NTl" />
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
                  <Trans id="HttmMg" />
                </Heading>
              </Column>
              <div className="col-span-2 row-start-2 sm:col-auto sm:row-auto text-sm text-slate-600 dark:text-slate-300">
                <Trans
                  id="9IfllE"
                  components={{
                    0: <StrongText />,
                    1: <StrongText />,
                    2: <StrongText />,
                  }}
                />
              </div>
            </div>
            <div className="contents sm:flex sm:w-full sm:flex-col sm:gap-2 sm:max-w-[200px] sm:items-end">
              <WrappingRow
                className="col-start-2 row-start-1 sm:col-auto sm:row-auto"
                align="center"
                justify="end"
                gapX="1.5"
                gapY="1"
              >
                <span className="shrink-0 rounded-full bg-gradient-to-r from-pink-500 to-pink-600 px-1.5 py-0.5 text-[11px] sm:text-xs font-semibold text-white border border-pink-400 whitespace-nowrap">
                  -{discountPercentage(licensePrice)}
                  {"% "}
                  <Trans id="Bdtwnw" />
                </span>
                <Text scale="xl3" weight="bold">
                  ${licensePrice.price}
                </Text>
                <Text
                  position="relative"
                  scale="base"
                  weight="medium"
                  className="text-slate-600 dark:text-slate-300"
                >
                  ${licensePrice.originalPrice}
                  <span className="w-full h-px bg-slate-500 -rotate-[10deg] absolute inset-x-0 top-1/2 dark:bg-slate-200" />
                </Text>
              </WrappingRow>
              <ThemedButton
                data-element-id="pricing-bulk-license-buy-button"
                theme="blue"
                className="col-span-2 row-start-3 w-full sm:col-auto sm:row-auto sm:w-fit"
                onClick={() => {
                  callback4({
                    name: "Bulk License",
                    id: "bulk_license",
                    paddlePriceID:
                      SharedEnvironment.sharedEnv
                        .NEXT_PUBLIC_PADDLE_BULK_PRICE_ID,
                  });
                }}
              >
                <Trans id="HK09MK" />
              </ThemedButton>
              <PromotionView className="sm:mx-0 mx-auto col-span-2 row-start-4 sm:col-auto sm:row-auto text-xs" />
            </div>
          </ResponsiveGrid>
          <Column
            padding="4"
            bordered
            className="border-slate-900/10 dark:border-white/10"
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
                <Trans id="Ank_43" />
              </Heading>
              <div className="text-sm text-slate-600 dark:text-slate-300">
                <Trans
                  id="Ix4ZTb"
                  components={{
                    0: <StrongText />,
                    1: <StrongText />,
                  }}
                />
              </div>
            </Stack>
            <div className="flex w-full flex-col gap-2 items-start w-full sm:max-w-[155px] sm:items-end">
              <ThemedButton
                data-element-id="pricing-custom-link"
                as="a"
                theme="slate"
                className="w-full"
                href={localizeHref("https://custom.typingmind.com")}
                target="_blank"
              >
                <Trans id="DMAOgZ" />
              </ThemedButton>
            </div>
          </Column>
        </Column>
      </Stack>
      <Column
        as="section"
        mt="24"
        className="text-white"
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
          <Trans id="h902gP" />
        </Heading>
        <Paragraph scale="sm" weight="medium">
          <Trans
            id="3-bTLm"
            components={{
              0: <b />,
            }}
          />
        </Paragraph>
        <ThemedButton
          data-element-id="pricing-changelog-link"
          theme="white"
          className="!text-sm w-fit mx-auto"
          target="_blank"
          as="a"
          href={localizeHref("https://www.typingmind.com/changelog")}
        >
          <Trans id="wSbUOV" />
        </ThemedButton>
      </Column>
      <Column as="section" mt="24" paddingSm="2" gap="8">
        <DialogHeading scale="xl3" className="sm:text-4xl">
          <Trans id="I8g_BK" />
        </DialogHeading>
        <div className="w-full columns-1 gap-x-10 sm:columns-2">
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
                {pricingSection.items.map((item) => (
                  <SplitRow as="li" py="1.5" key={item.label.id}>
                    <Text scale="sm">{i18n._(item.label)}</Text>
                    {item.icons ? (
                      <InlineRow gap="1" noShrink>
                        {item.icons.map((_Viewe3, index) => (
                          <_Viewe3
                            aria-hidden="true"
                            className="h-4 w-4 shrink-0"
                            width="100%"
                            height="100%"
                            key={index}
                          />
                        ))}
                      </InlineRow>
                    ) : item.logos ? (
                      <InlineRow gap="1" noShrink>
                        {item.logos.map((logo) =>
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
                            <NameAltView
                              name={logo.sprite}
                              alt={logo.alt}
                              className="block h-4 w-4 shrink-0 overflow-hidden rounded-full bg-white"
                              key={logo.alt}
                            />
                          ),
                        )}
                      </InlineRow>
                    ) : (
                      <item.icon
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
        </div>
        <Row justify="center" className="-mt-6" align="none">
          <a
            data-element-id="pricing-feature-list-link"
            href="https://docs.typingmind.com/feature-list"
            target="_blank"
            className="flex items-center justify-center gap-1 w-fit font-medium text-blue-600 dark:text-blue-400 mx-auto hover:underline text-center transition-all"
          >
            <Trans id="EVqBJV" />
            <ArrowRightIcon className="h-4 w-4 shrink-0" />
          </a>
        </Row>
      </Column>
      <Stack mt="24">
        <ShowTitleView showTitle={true} />
      </Stack>
      <PricingTooltip />
    </div>
  );
}
