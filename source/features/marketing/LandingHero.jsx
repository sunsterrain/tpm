import { CheckIcon } from "../../shared/icons/CheckIcon.jsx";
import { landingHeroGradient } from "./landingHeroGradient.js";
import { landingBenefitMessages } from "./landingBenefitMessages.js";
import { GradientBackdrop } from "./GradientBackdrop.jsx";
import { useLingui, Trans } from "@lingui/react";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.jsx";
import { SlidingArrowRight } from "../../shared/ui/icons/SlidingArrowRight.jsx";
import {
  HeroAnnouncementPill,
  HeroBackground,
  HeroBenefitCheck,
  HeroBenefitGrid,
  HeroBenefitItem,
  HeroBenefitText,
  HeroDescription,
  HeroDotPattern,
  HeroGlow,
  HeroGradientDot,
  HeroGradientLayer,
  LandingHeroBuyLicenseButton,
  LandingHeroTitle,
  OffToday014DayColumn,
  TheBest0FrontendForAi0Section,
} from "./LandingHeroElements.jsx";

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
    <TheBest0FrontendForAi0Section as="section">
      <HeroBackground aria-hidden="true">
        <HeroGradientLayer />
        <HeroDotPattern />
        <HeroGlow />
      </HeroBackground>
      <Box mx="auto" maxWidth="4xl">
        <HeroAnnouncementPill>
          <HeroGradientDot />
          {intro ||
            _({
              id: "8rNn0K" /* The AI client you actually own */,
            })}
        </HeroAnnouncementPill>
        <Stack mt="6">
          {title || (
            <LandingHeroTitle>
              <Trans
                id="cxx9Mf"
                /* The best <0>frontend for AI</0> */ components={{
                  0: (
                    <Text
                      style={{
                        color: "#3b82f6",
                        backgroundImage: landingHeroGradient,
                        WebkitTextFillColor: "transparent",
                      }}
                      gradient
                      inlineBlock
                      className="pb-1"
                    />
                  ),
                }}
              />
            </LandingHeroTitle>
          )}
        </Stack>
        <Stack mt="5" mtSm="6">
          {description || (
            <HeroDescription>
              <Trans
                id="ppDL3t" /* Advanced chat UI for AI. All models in one place. Private and local. */
              />
            </HeroDescription>
          )}
        </Stack>
        <OffToday014DayColumn>
          <LandingHeroBuyLicenseButton
            data-element-id="landing-hero-buy-license-button"
            id="main-buy-license-button"
            onClick={onBuyLicense}
            style={{
              backgroundImage: landingHeroGradient,
            }}
            fullWidth
            group
          >
            {ctaText ||
              _({
                id: "Wc4YZZ" /* Get a lifetime license */,
              })}
            <SlidingArrowRight />
          </LandingHeroBuyLicenseButton>
          <Paragraph scale="sm" tone="slateMuted">
            <Trans
              id="dgZ_yu"
              /* <0>50% off today!</0> 14-day money-back guarantee. */ components={{
                0: <Text weight="semibold" tone="error" />,
              }}
            />
          </Paragraph>
        </OffToday014DayColumn>
        <ResponsiveCenteredRow mt="8" gapSm="3">
          <img
            decoding="async"
            src="/assets/landing-page/user-avatars.webp"
            alt={_({
              id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
            })}
            className="w-[180px] aspect-[628/143] mix-blend-multiply"
          />
          <Paragraph scale="sm" tone="captionSlate">
            <Trans
              id="POlfVr"
              /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                0: <b className="text-slate-900" />,
              }}
            />
          </Paragraph>
        </ResponsiveCenteredRow>
      </Box>
      <HeroBenefitGrid
        as="ul"
        columns={{
          base: 1,
          sm: 2,
          lg: 4,
        }}
      >
        {(
          benefits ||
          landingBenefitMessages.map((landingBenefitMessage) =>
            i18n._(landingBenefitMessage),
          )
        ).map((benefit) => (
          <HeroBenefitItem as="li" key={benefit}>
            <HeroBenefitCheck>
              <CheckIcon thick={true} className="h-3.5 w-3.5" />
            </HeroBenefitCheck>
            <HeroBenefitText>{benefit}</HeroBenefitText>
          </HeroBenefitItem>
        ))}
      </HeroBenefitGrid>
      <Stack mt="14" mtSm="16">
        <ReviewSiteBadgeRow />
      </Stack>
      <GradientBackdrop className="mt-10 sm:mt-14" />
    </TheBest0FrontendForAi0Section>
  );
}
