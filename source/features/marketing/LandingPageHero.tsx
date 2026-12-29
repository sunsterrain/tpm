import type { ComponentProps, MouseEvent } from "react";

import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { Trans, useLingui } from "@lingui/react";

import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.tsx";

import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.tsx";
import { GradientBackdrop } from "./GradientBackdrop.tsx";

interface LandingPageHeroProps {
  ctaText: boolean | undefined;
  openBuyDialog: (event: MouseEvent<any>) => void;
  showTryFreeButton: boolean;
  onTryNow: () => void;
}

export function LandingPageHero({
  ctaText,
  openBuyDialog,
  showTryFreeButton,
  onTryNow,
}: LandingPageHeroProps) {
  const { _: translate } = useLingui();
  return (
    <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
      <LandingFeatureColumn>
        <div className="space-y-3 mx-auto sm:max-w-none">
          <h1 className="text-4xl font-bold sm:text-5xl lg:text-6xl">
            <Trans
              id="The best <0> frontend for AI</0>"
              components={{
                0: (
                  <span
                    style={{
                      color: "#3b82f6",
                      backgroundImage:
                        "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                      WebkitTextFillColor: "transparent",
                    }}
                    className="bg-clip-text text-transparent inline-block"
                  />
                ),
              }}
            />
          </h1>
          <p className="text-slate-800 text-lg sm:text-xl md:whitespace-nowrap">
            <Trans id="Advanced chat UI for AI. All models in one place. Private and local." />
          </p>
        </div>
        <div className="grid grid-cols-1 gap-2 mx-auto items-center justify-center max-w-sm">
          <LandingBuyLicenseButton
            placement="hero"
            ctaText={ctaText}
            onClick={openBuyDialog}
            className="!h-12 !px-5 sm:!px-6"
            fitWidth={false}
            defaultLabel={translate("Get a lifetime license")}
          />
          {showTryFreeButton ? (
            <LandingTryFreeButton
              data-element-id="landing-try-free-button"
              style={{
                color: "#000",
              }}
              onClick={() => {
                trackVercelEvent("landing-try-for-free-clicked");
                onTryNow();
              }}
            >
              <Trans id="Try for free" />
            </LandingTryFreeButton>
          ) : null}
        </div>
        <ResponsiveCenteredRow className="mx-auto">
          <div className="w-[200px] aspect-[628/143]">
            <img
              decoding="async"
              src="/assets/landing-page/user-avatars.webp"
              className="w-[200px] aspect-[628/143]"
              alt={translate("20,641+ happy customers use TypingMind daily")}
            />
          </div>
          <p className="text-sm text-slate-600 text-start">
            <Trans
              id="<0>20,641+</0> happy customers use TypingMind daily"
              components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </p>
        </ResponsiveCenteredRow>
        <ReviewSiteBadgeRow />
        <GradientBackdrop />
      </LandingFeatureColumn>
    </div>
  );
}

function LandingFeatureColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col px-4 sm:px-6 lg:px-8 pt-4 mx-auto gap-y-6 sm:gap-y-10"
      {...props}
    />
  );
}

function LandingTryFreeButton(props: ButtonProps) {
  return (
    <Button
      theme="transparent"
      className="rounded-xl font-semibold inline-flex items-center justify-center gap-1.5 transition-colors text-sm px-4 text-center antialiased focus-visible:outline-offset-2 disabled:text-neutral-400 h-10 focus-visible:outline-slate-900 sm:text-base leading-normal hover:text-black disabled:bg-gray-200 text-black/80 hover:bg-slate-200"
      {...props}
    />
  );
}
