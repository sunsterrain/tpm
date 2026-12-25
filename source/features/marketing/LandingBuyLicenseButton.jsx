import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { FeatureGrid } from "./FeatureGrid.jsx";
import { FeatureCard } from "./FeatureCard.jsx";
import { AnimatedList } from "./AnimatedList.jsx";
import { Trans } from "@lingui/react";
import { OrbitingCircles } from "./OrbitingCircles.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { SquareBox20 } from "../../shared/ui/common/SquareBox20.jsx";
import { SquareBox40 } from "../../shared/ui/common/SquareBox40.jsx";
import { GradientDotBadge } from "../../shared/ui/blocks/GradientDotBadge.jsx";
import { FullSizeSprite } from "../../shared/ui/icons/FullSizeSprite.jsx";
import { LandingSection } from "../../shared/ui/layout/LandingSection.jsx";
import { SlidingArrowRight } from "../../shared/ui/icons/SlidingArrowRight.jsx";
import { SmallSpriteBox } from "../../shared/ui/layout/SmallSpriteBox.jsx";
import {
  BuyLicenseFigure,
  BuyLicenseGlowImage,
  BuyLicenseLogo,
} from "./LandingBuyLicenseButtonElements.jsx";

export function LandingBuyLicenseButton({
  p: handleThemedButtonClick,
  ctaText,
  _,
}) {
  return (
    <LandingSection spaceSm="16">
      <Column align="center" mx="auto" gap="4">
        <GradientDotBadge>
          <Trans id="8ZThxJ" /* Why TypingMind */ />
        </GradientDotBadge>
        <DialogHeading scale="xl3" className="sm:text-5xl">
          <Trans
            id="AQ-gYl"
            /* The all-in-one platform for <0> AI chats</0> */ components={{
              0: <Text inlineBlock />,
            }}
          />
        </DialogHeading>
        <Paragraph tone="slateBody" scale="base">
          <Trans
            id="T3k0W8" /* More than 20,641+ customers have set up their own personal AI workspaces. */
          />
        </Paragraph>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="customer-count"
          onClick={handleThemedButtonClick}
          group
          fitWidth
        >
          {ctaText ||
            _({
              id: "Wc4YZZ" /* Get a lifetime license */,
            })}
          <SlidingArrowRight />
        </ThemedButton>
      </Column>
      <FeatureGrid>
        <FeatureCard
          title={_({
            id: "hOiMDD" /* Multi AI chat models */,
          })}
          description={_({
            id: "8EPs3C" /* Access ChatGPT, Claude, Gemini, and any LLMs through a single interface. Seamlessly switch... */,
          })}
          contentSectionClassName="flex items-center justify-center mx-auto overflow-hidden w-full h-full"
          className="col-span-1 overflow-hidden"
        >
          <CenteredRow position="relative" className="w-[400px]" squareAspect>
            <BuyLicenseGlowImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/MnchKmmaK.webp"
            />
            <BuyLicenseLogo>
              <img loading="lazy" decoding="async" src="/logo.png" />
            </BuyLicenseLogo>
            <OrbitingCircles radius={50} duration={20}>
              <SquareBox20>
                <FullSizeSprite src="/assets/landing-page/openrouter-logo.webp" />
              </SquareBox20>
              <SquareBox20>
                <FullSizeSprite src="/assets/landing-page/mistra-logo.webp" />
              </SquareBox20>
              <SquareBox20>
                <FullSizeSprite src="/assets/landing-page/meta-logo.webp" />
              </SquareBox20>
            </OrbitingCircles>
            <OrbitingCircles
              radius={100}
              duration={10}
              orbitClassName="border-slate-200"
            >
              <SquareBox40>
                <FullSizeSprite src="/assets/landing-page/openai-gpt-logo.webp" />
              </SquareBox40>
              <SquareBox40>
                <FullSizeSprite src="/assets/landing-page/google-gemini-logo.webp" />
              </SquareBox40>
              <SquareBox40>
                <FullSizeSprite src="/assets/landing-page/claude-logo.webp" />
              </SquareBox40>
              <SquareBox40>
                <FullSizeSprite src="/assets/landing-page/deepseek-logo.webp" />
              </SquareBox40>
            </OrbitingCircles>
            <OrbitingCircles
              radius={150}
              duration={25}
              orbitClassName="border-slate-100"
            >
              <SmallSpriteBox>
                <FullSizeSprite src="/assets/landing-page/replit-logo.webp" />
              </SmallSpriteBox>
              <SmallSpriteBox>
                <FullSizeSprite src="/assets/landing-page/qwen-logo.webp" />
              </SmallSpriteBox>
            </OrbitingCircles>
          </CenteredRow>
        </FeatureCard>
        <FeatureCard
          title={_({
            id: "VKHfTO" /* No monthly fee, no usage limit */,
          })}
          className="col-span-1"
          description={_({
            id: "3uPmxM" /* Bring your own API keys and only pay for actual usage. No recurring fees, subscriptions, o... */,
          })}
          contentSectionClassName="overflow-hidden h-fit"
        >
          <BuyLicenseFigure>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/no-monthly-fee.webp"
            />
          </BuyLicenseFigure>
        </FeatureCard>
        <FeatureCard
          title={_({
            id: "AqvbUg" /* Privacy-first local storage */,
          })}
          className="col-span-1"
          description={_({
            id: "iz6kHk" /* All your data remains securely stored on your device. Zero data collection or transmission... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center h-fit w-fit mx-auto"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/privacy-first-local-storage-chat.webp"
              alt={_({
                id: "895Ba6" /* Privacy-first local storage UI chat app */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={_({
            id: "Q9JgY7" /* Best-in-class powerful features */,
          })}
          className="col-span-1"
          description={_({
            id: "7K1Yjn" /* Complete suite of professional tools featuring Project settings, Canvas editors, Artifacts... */,
          })}
          contentSectionClassName="overflow-hidden mx-auto w-fit"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/many-powerful-features.webp"
              alt={_({
                id: "Q9JgY7" /* Best-in-class powerful features */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={_({
            id: "lMdUc4" /* Comprehensive AI Agent builder */,
          })}
          className="col-span-1"
          description={_({
            id: "qdbGgI" /* Design custom AI agents, develop plugins, and create prompts. Seamlessly integrate with yo... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/smart-ai-agents.webp"
              alt={_({
                id: "vCiOeW" /* Create smart AI Agents */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={_({
            id: "cEQHs-" /* Flexible integration via plugins */,
          })}
          className="col-span-1"
          contentSectionClassName="h-full overflow-hidden flex justify-center mx-auto my-6 mx-4"
          description={_({
            id: "cGrG-3" /* Enhance functionality by connecting your preferred tools and data sources through our comp... */,
          })}
        >
          <AnimatedList>
            {[
              "web-search",
              "perplexity",
              "stable-diffusion",
              "dall-e",
              "mermaid-diagram",
              "interactive-canvas",
            ].map((item, index) => (
              <div className="w-[250px] aspect-[1158/280]" key={index}>
                <img
                  loading="lazy"
                  decoding="async"
                  src={`/assets/landing-page/${item}.webp`}
                />
              </div>
            ))}
          </AnimatedList>
        </FeatureCard>
      </FeatureGrid>
    </LandingSection>
  );
}
