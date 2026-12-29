import type { ElementType, ComponentProps, Key, MouseEvent } from "react";

import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { landingHeroGradient } from "./landingHeroGradient.ts";
import { landingBenefitMessages } from "./landingBenefitMessages.ts";
import { GradientBackdrop } from "./GradientBackdrop.tsx";
import { useLingui, Trans } from "@lingui/react";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.tsx";

import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.tsx";
import { SlidingArrowRight } from "./ui/SlidingArrowRight.tsx";

interface LandingHeroProps {
  title: boolean | undefined;
  description: boolean | undefined;
  intro: boolean | undefined;
  ctaText: boolean | undefined;
  benefits: any;
  onBuyLicense: (event: MouseEvent<any>) => void;
}

export function LandingHero({
  title,
  description,
  intro,
  ctaText,
  benefits,
  onBuyLicense,
}: LandingHeroProps) {
  const { i18n, _: translate } = useLingui();
  return (
    <LandingHeroFrame as="section">
      <div
        className="absolute overflow-hidden pointer-events-none top-0 inset-x-0 -z-10 h-[760px]"
        aria-hidden="true"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/80 via-cyan-50/50 to-white" />
        <HeroDotPattern />
        <div className="w-full absolute rounded-full max-w-4xl left-1/2 top-48 h-72 -translate-x-1/2 bg-blue-400/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl">
        <HeroAnnouncementPill>
          <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]" />
          {intro || translate("The AI client you actually own")}
        </HeroAnnouncementPill>
        <div className="mt-6">
          {title || (
            <LandingHeroTitle>
              <Trans
                id="The best <0>frontend for AI</0>"
                components={{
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
            </LandingHeroTitle>
          )}
        </div>
        <div className="mt-5 sm:mt-6">
          {description || (
            <p className="text-slate-600 text-lg max-w-2xl mx-auto sm:text-xl text-balance">
              <Trans id="Advanced chat UI for AI. All models in one place. Private and local." />
            </p>
          )}
        </div>
        <div className="flex flex-col mt-8 sm:mt-10 items-center gap-3">
          <ThemedButton
            className="sm:w-auto !h-14 !px-8 !text-lg !rounded-2xl shadow-lg shadow-blue-600/25 w-full group"
            data-element-id="landing-hero-buy-license-button"
            id="main-buy-license-button"
            onClick={onBuyLicense}
            style={{
              backgroundImage: landingHeroGradient,
            }}
          >
            {ctaText || translate("Get a lifetime license")}
            <SlidingArrowRight />
          </ThemedButton>
          <p className="text-sm text-slate-500">
            <Trans
              id="<0>50% off today!</0> 14-day money-back guarantee."
              components={{
                0: <span className="font-semibold text-red-500" />,
              }}
            />
          </p>
        </div>
        <ResponsiveCenteredRow className="mt-8 sm:gap-3">
          <img
            decoding="async"
            src="/assets/landing-page/user-avatars.webp"
            alt={translate("20,641+ happy customers use TypingMind daily")}
            className="w-[180px] aspect-[628/143] mix-blend-multiply"
          />
          <p className="text-sm text-slate-600">
            <Trans
              id="<0>20,641+</0> happy customers use TypingMind daily"
              components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </p>
        </ResponsiveCenteredRow>
      </div>
      <ul className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px mx-auto mt-14 sm:mt-16 max-w-6xl overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 shadow-sm">
        {(
          benefits ||
          landingBenefitMessages.map((landingBenefitMessage) => i18n._(landingBenefitMessage))
        ).map((benefit: Key) => (
          <li className="flex items-start gap-3 bg-white p-4 sm:p-5 text-start" key={benefit}>
            <HeroBenefitCheck>
              <CheckIcon thick={true} className="w-3.5 h-3.5" />
            </HeroBenefitCheck>
            <span className="text-slate-700 font-medium leading-6 text-[15px]">
              {benefit as any}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-14 sm:mt-16">
        <ReviewSiteBadgeRow />
      </div>
      <GradientBackdrop className="mt-10 sm:mt-14" />
    </LandingHeroFrame>
  );
}

function LandingHeroFrame({
  as: Tag = "div",
  ...props
}: ComponentProps<"div"> & { as?: ElementType }) {
  return (
    <Tag
      className="relative lg:px-8 pb-24 pt-28 px-4 sm:px-6 isolate sm:pt-36 sm:pb-32"
      {...props}
    />
  );
}

function HeroDotPattern(props: ComponentProps<"div">) {
  return (
    <div
      className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)]"
      {...props}
    />
  );
}

function HeroAnnouncementPill(props: ComponentProps<"div">) {
  return (
    <div
      className="flex items-center mx-auto w-fit gap-2 rounded-full bg-white/80 px-3 py-1 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur"
      {...props}
    />
  );
}

function LandingHeroTitle(props: ComponentProps<"h1">) {
  return (
    <h1
      className="text-[length:clamp(2.25rem,11vw,3rem)] leading-[1.1] sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900"
      {...props}
    />
  );
}

function HeroBenefitCheck(props: ComponentProps<"span">) {
  return (
    <span
      className="flex items-center h-6 w-6 text-blue-600 shrink-0 rounded-full mt-0.5 justify-center bg-blue-50 ring-1 ring-blue-100"
      {...props}
    />
  );
}
