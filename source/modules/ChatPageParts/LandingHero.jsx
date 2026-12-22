import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import {
  landingHeroGradient,
  landingBenefitMessages,
  GradientBackdrop,
} from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ReviewSiteBadges } from "./ReviewSiteBadges.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function LandingHero({
  title,
  description,
  intro,
  ctaText,
  benefits,
  onBuyLicense,
}) {
  const { i18n, _ } = useLingui();
  return (
    <Stack
      as="section"
      position="relative"
      pxLg="8"
      pb="24"
      pt="28"
      px="4"
      pxSm="6"
      className="isolate sm:pt-36 sm:pb-32"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/80 via-cyan-50/50 to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)]" />
        <div className="absolute left-1/2 top-48 h-72 w-full max-w-4xl -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl">
        <Row
          mx="auto"
          fitWidth
          gap="2"
          rounded="full"
          className="bg-white/80"
          px="3"
          py="1"
          textSize="sm"
          weight="medium"
          extraClassName="text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur"
        >
          <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]" />
          {intro ||
            _({
              id: "8rNn0K" /* The AI client you actually own */,
            })}
        </Row>
        <Stack mt="6">
          {title || (
            <h1 className="text-[length:clamp(2.25rem,11vw,3rem)] leading-[1.1] sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900">
              <Trans
                id="cxx9Mf"
                /* The best <0>frontend for AI</0> */ components={{
                  0: (
                    <span
                      style={{
                        color: "#3b82f6",
                        backgroundImage: landingHeroGradient,
                        WebkitTextFillColor: "transparent",
                      }}
                      className="bg-clip-text text-transparent inline-block pb-1"
                    />
                  ),
                }}
              />
            </h1>
          )}
        </Stack>
        <Stack mt="5" mtSm="6">
          {description || (
            <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 text-balance">
              <Trans
                id="ppDL3t" /* Advanced chat UI for AI. All models in one place. Private and local. */
              />
            </p>
          )}
        </Stack>
        <Column mt="8" mtSm="10" align="center" gap="3">
          <ThemedButton
            data-element-id="landing-hero-buy-license-button"
            id="main-buy-license-button"
            onClick={onBuyLicense}
            style={{
              backgroundImage: landingHeroGradient,
            }}
            className="group w-full sm:w-auto !h-14 !px-8 !text-lg !rounded-2xl shadow-lg shadow-blue-600/25"
          >
            {ctaText ||
              _({
                id: "Wc4YZZ" /* Get a lifetime license */,
              })}
            <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
          </ThemedButton>
          <Paragraph scale="sm" className="text-slate-500">
            <Trans
              id="dgZ_yu"
              /* <0>50% off today!</0> 14-day money-back guarantee. */ components={{
                0: <Text weight="semibold" tone="error" />,
              }}
            />
          </Paragraph>
        </Column>
        <Column
          mt="8"
          responsiveRow
          align="center"
          justify="center"
          gap="2"
          gapSm="3"
        >
          <img
            decoding="async"
            src="/assets/landing-page/user-avatars.webp"
            alt={_({
              id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
            })}
            className="w-[180px] aspect-[628/143] mix-blend-multiply"
          />
          <Paragraph scale="sm" className="text-slate-600">
            <Trans
              id="POlfVr"
              /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </Paragraph>
        </Column>
      </div>
      <ResponsiveGrid
        as="ul"
        columns={{
          base: 1,
          sm: 2,
          lg: 4,
        }}
        gap="px"
        className="mx-auto mt-14 sm:mt-16 max-w-6xl overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 shadow-sm"
      >
        {(
          benefits ||
          landingBenefitMessages.map((landingBenefitMessage) =>
            i18n._(landingBenefitMessage),
          )
        ).map((benefit) => (
          <Row
            as="li"
            align="start"
            gap="3"
            className="bg-white"
            padding="4"
            paddingSm="5"
            textAlign="start"
            key={benefit}
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100">
              <CheckIcon thick={true} className="h-3.5 w-3.5" />
            </span>
            <span className="text-[15px] leading-6 font-medium text-slate-700">
              {benefit}
            </span>
          </Row>
        ))}
      </ResponsiveGrid>
      <Stack mt="14" mtSm="16">
        <ReviewSiteBadges />
      </Stack>
      <GradientBackdrop className="mt-10 sm:mt-14" />
    </Stack>
  );
}
