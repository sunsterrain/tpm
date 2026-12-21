import { CheckIcon } from "../icons/CheckIcon.jsx";
import { ArrowRightIcon } from "../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import {
  landingHeroGradient,
  landingBenefitMessages,
  GradientBackdrop,
} from "../ChatPage.jsx";
import { useLingui, Trans } from "@lingui/react";
import { IncludeDarkModeView } from "./IncludeDarkModeView.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function LandingHero({
  title: title2,
  description,
  intro,
  ctaText,
  benefits,
  onBuyLicense,
}) {
  let { i18n, _: _ } = useLingui();
  return (
    <section className="relative isolate px-4 sm:px-6 lg:px-8 pt-28 sm:pt-36 pb-24 sm:pb-32">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[760px] overflow-hidden"
      >
        <div className="absolute inset-0 bg-gradient-to-b from-blue-100/80 via-cyan-50/50 to-white" />
        <div className="absolute inset-0 bg-[radial-gradient(#cbd5e1_1px,transparent_1px)] [background-size:22px_22px] [mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)] [-webkit-mask-image:radial-gradient(ellipse_55%_45%_at_50%_30%,#000_10%,transparent_100%)]" />
        <div className="absolute left-1/2 top-48 h-72 w-full max-w-4xl -translate-x-1/2 rounded-full bg-blue-400/20 blur-3xl" />
      </div>
      <div className="mx-auto max-w-4xl">
        <div className="mx-auto flex w-fit items-center gap-2 rounded-full bg-white/80 px-3 py-1 text-sm font-medium text-slate-700 shadow-sm ring-1 ring-slate-200 backdrop-blur">
          <span className="h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-[#3c4cfb] via-[#a272f4] to-[#79c1f9]" />
          {intro ||
            _({
              id: "8rNn0K",
            })}
        </div>
        <div className="mt-6">
          {title2 || (
            <h1 className="text-[length:clamp(2.25rem,11vw,3rem)] leading-[1.1] sm:text-6xl lg:text-7xl font-bold tracking-tight text-slate-900">
              <Trans
                id="cxx9Mf"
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
            </h1>
          )}
        </div>
        <div className="mt-5 sm:mt-6">
          {description || (
            <p className="mx-auto max-w-2xl text-lg sm:text-xl text-slate-600 text-balance">
              <Trans id="ppDL3t" />
            </p>
          )}
        </div>
        <Stack layout="column" align="center" gap="3" className="mt-8 sm:mt-10">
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
                id: "Wc4YZZ",
              })}
            <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
          </ThemedButton>
          <Text as="p" scale="sm" className="text-slate-500">
            <Trans
              id="dgZ_yu"
              components={{
                0: <Text as="span" tone="error" weight="semibold" />,
              }}
            />
          </Text>
        </Stack>
        <Stack
          layout="column"
          align="center"
          justify="center"
          gap="2"
          className="mt-8 sm:flex-row sm:gap-3"
        >
          <img
            decoding="async"
            src="/assets/landing-page/user-avatars.webp"
            alt={_({
              id: "rQ9ctm",
            })}
            className="w-[180px] aspect-[628/143] mix-blend-multiply"
          />
          <Text as="p" scale="sm" className="text-slate-600">
            <Trans
              id="POlfVr"
              components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </Text>
        </Stack>
      </div>
      <ul className="mx-auto mt-14 sm:mt-16 grid max-w-6xl grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-2xl bg-slate-200 ring-1 ring-slate-200 shadow-sm">
        {(
          benefits ||
          landingBenefitMessages.map((landingBenefitMessage) =>
            i18n._(landingBenefitMessage),
          )
        ).map((item) => (
          <li
            className="flex items-start gap-3 bg-white p-4 sm:p-5 text-start"
            key={item}
          >
            <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-blue-50 text-blue-600 ring-1 ring-blue-100">
              <CheckIcon thick={true} className="h-3.5 w-3.5" />
            </span>
            <span className="text-[15px] leading-6 font-medium text-slate-700">
              {item}
            </span>
          </li>
        ))}
      </ul>
      <div className="mt-14 sm:mt-16">
        <IncludeDarkModeView />
      </div>
      <GradientBackdrop className="mt-10 sm:mt-14" />
    </section>
  );
}
