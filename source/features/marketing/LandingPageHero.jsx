import { Box } from "../../shared/ui/Box.jsx";
import {
  LandingFeatureColumn,
  TryForFreeGrid,
  LandingTryFreeButton,
} from "./LandingPageElements.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.jsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.jsx";
import { trackVercelEvent } from "../account/accountHelpers.ts";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.jsx";
import { GradientBackdrop } from "./GradientBackdrop.jsx";

export function LandingPageHero({ ctaText, openBuyDialog, showTryFreeButton, onTryNow }) {
  const { _ } = useLingui();
  return (
    <Box position="relative" mxSm="auto" roundedTop="2xl" roundedTopSm="45px">
      <LandingFeatureColumn>
        <Stack space="3" mx="auto" maxWidthSm="none">
          <Text as="h1" scale="4xl" weight="bold" textSizeSm="5xl" textSizeLg="6xl">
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
          </Text>
          <Text as="p" tone="slate-800" scale="lg" textSizeSm="xl" whitespaceMd="nowrap">
            <Trans
              id="ppDL3t" /* Advanced chat UI for AI. All models in one place. Private and local. */
            />
          </Text>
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
          <Box w="200px" aspect="628/143">
            <Box
              as="img"
              decoding="async"
              src="/assets/landing-page/user-avatars.webp"
              w="200px"
              aspect="628/143"
              alt={_({
                id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
              })}
            />
          </Box>
          <Paragraph scale="sm" tone="captionSlate" layout="start">
            <Trans
              id="POlfVr"
              /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                0: <Text as="b" tone="slateStrong" />,
              }}
            />
          </Paragraph>
        </ResponsiveCenteredRow>
        <ReviewSiteBadgeRow />
        <GradientBackdrop />
      </LandingFeatureColumn>
    </Box>
  );
}
