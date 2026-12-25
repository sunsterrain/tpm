import {
  LandingFeatureColumn,
  TryForFreeGrid,
  LandingTryFreeButton,
} from "./LandingPageElements.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.jsx";
import { trackVercelEvent } from "../account/accountHelpers.js";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.jsx";
import { GradientBackdrop } from "./GradientBackdrop.jsx";

export function LandingPageHero({ ctaText, openBuyDialog, showTryFreeButton, onTryNow }) {
  const { _ } = useLingui();
  return (
    <div className="relative sm:mx-auto rounded-t-2xl sm:rounded-t-[45px]">
      <LandingFeatureColumn>
        <Stack space="3" mx="auto" className="sm:max-w-none">
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold">
            <Trans
              id="JkIU05"
              /* The best <0> frontend for AI</0> */ components={{
                0: (
                  <Text
                    style={{
                      color: "#3b82f6",
                      backgroundImage:
                        "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                      WebkitTextFillColor: "transparent",
                    }}
                    gradient
                    inlineBlock
                  />
                ),
              }}
            />
          </h1>
          <p className="text-slate-800 text-lg sm:text-xl md:whitespace-nowrap">
            <Trans
              id="ppDL3t" /* Advanced chat UI for AI. All models in one place. Private and local. */
            />
          </p>
        </Stack>
        <TryForFreeGrid>
          <LandingBuyLicenseButton
            placement="hero"
            ctaText={ctaText}
            onClick={openBuyDialog}
            height="12"
            className="!px-5 sm:!px-6"
            fitWidth={false}
            defaultLabel={_({
              id: "Wc4YZZ" /* Get a lifetime license */,
            })}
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
              <Trans id="XjMylT" /* Try for free */ />
            </LandingTryFreeButton>
          ) : null}
        </TryForFreeGrid>
        <ResponsiveCenteredRow mx="auto">
          <div className="w-[200px] aspect-[628/143]">
            <img
              decoding="async"
              src="/assets/landing-page/user-avatars.webp"
              className="w-[200px] aspect-[628/143]"
              alt={_({
                id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
              })}
            />
          </div>
          <Paragraph scale="sm" tone="captionSlate" layout="start">
            <Trans
              id="POlfVr"
              /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </Paragraph>
        </ResponsiveCenteredRow>
        <ReviewSiteBadgeRow />
        <GradientBackdrop />
      </LandingFeatureColumn>
    </div>
  );
}
