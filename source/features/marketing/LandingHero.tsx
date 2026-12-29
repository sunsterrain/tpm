import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { landingHeroGradient } from "./landingHeroGradient.ts";
import { landingBenefitMessages } from "./landingBenefitMessages.ts";
import { GradientBackdrop } from "./GradientBackdrop.tsx";
import { useLingui, Trans } from "@lingui/react";
import { ReviewSiteBadgeRow } from "./ReviewSiteBadgeRow.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { ResponsiveCenteredRow } from "../../shared/ui/layout/ResponsiveCenteredRow.tsx";
import { SlidingArrowRight } from "./ui/SlidingArrowRight.tsx";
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
  LandingHeroOffer,
  LandingHeroFrame,
} from "./LandingHeroElements.tsx";
import type { Key, MouseEvent } from "react";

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
  const { i18n, _ } = useLingui();
  return (
    <LandingHeroFrame as="section">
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
                      pb="1"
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
        <LandingHeroOffer>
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
        </LandingHeroOffer>
        <ResponsiveCenteredRow mt="8" gapSm="3">
          <Box
            as="img"
            decoding="async"
            src="/assets/landing-page/user-avatars.webp"
            alt={_({
              id: "rQ9ctm" /* 20,641+ happy customers use TypingMind daily */,
            })}
            w="180px"
            aspect="628/143"
            className="mix-blend-multiply"
          />
          <Paragraph scale="sm" tone="captionSlate">
            <Trans
              id="POlfVr"
              /* <0>20,641+</0> happy customers use TypingMind daily */ components={{
                0: <Text as="b" tone="slateStrong" />,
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
          landingBenefitMessages.map((landingBenefitMessage) => i18n._(landingBenefitMessage))
        ).map((benefit: Key) => (
          <HeroBenefitItem as="li" key={benefit}>
            <HeroBenefitCheck>
              <CheckIcon thick={true} size="3.5" />
            </HeroBenefitCheck>
            <HeroBenefitText>{benefit as any}</HeroBenefitText>
          </HeroBenefitItem>
        ))}
      </HeroBenefitGrid>
      <Stack mt="14" mtSm="16">
        <ReviewSiteBadgeRow />
      </Stack>
      <GradientBackdrop className="mt-10 sm:mt-14" />
    </LandingHeroFrame>
  );
}
