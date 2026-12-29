import type { Translate } from "../../shared/types";
import { Box } from "../../shared/ui/Box.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import { FeatureGrid } from "./FeatureGrid.tsx";
import { FeatureCard } from "./FeatureCard.tsx";
import { AnimatedList } from "./AnimatedList.tsx";
import { Trans } from "@lingui/react";
import { OrbitingCircles } from "./OrbitingCircles.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { SquareBox } from "./ui/SquareBox.tsx";
import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";
import { LandingSection } from "./ui/LandingSection.tsx";
import { SmallSpriteBox } from "./ui/SmallSpriteBox.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";
import type { MouseEvent, ComponentProps } from "react";

function BuyLicenseGlowImage(props: ComponentProps<"img">) {
  return (
    <img
      className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
      {...props}
    />
  );
}

function BuyLicenseLogo(props: TextProps) {
  return <Text box="8" rounded="lg" position="relative" layer="10" overflowHidden {...props} />;
}

function LandingFeatureFigure(props: StackProps) {
  return <Stack w="2/3" squareAspect overflow="hidden" mx="auto" {...props} />;
}

interface ImageFeatureCardProps {
  title: string;
  description: string;
  contentSectionClassName: string;
  imageUrl: string;
  imageAlt: string;
}

function ImageFeatureCard({
  title,
  description,
  contentSectionClassName,
  imageUrl,
  imageAlt,
}: ImageFeatureCardProps) {
  return (
    <FeatureCard
      title={title}
      className="col-span-1"
      description={description}
      contentSectionClassName={contentSectionClassName}
    >
      <Stack fullHeight squareAspect>
        <img loading="lazy" decoding="async" src={imageUrl} alt={imageAlt} />
      </Stack>
    </FeatureCard>
  );
}

interface LandingWhyTypingMindSectionProps {
  openBuyDialog: (event: MouseEvent<any>) => void;
  ctaText: boolean | undefined;
  _: Translate;
}

export function LandingWhyTypingMindSection({
  openBuyDialog,
  ctaText,
  _,
}: LandingWhyTypingMindSectionProps) {
  return (
    <LandingSection spaceSm="16">
      <Column align="center" mx="auto" gap="4">
        <GradientDotBadge>
          <Trans id="8ZThxJ" /* Why TypingMind */ />
        </GradientDotBadge>
        <DialogHeading scale="xl3" textSizeSm="5xl">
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
        <LandingBuyLicenseButton
          placement="customer-count"
          ctaText={ctaText}
          onClick={openBuyDialog}
          defaultLabel={_({
            id: "Wc4YZZ" /* Get a lifetime license */,
          })}
        />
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
          <CenteredRow position="relative" w="400px" squareAspect>
            <BuyLicenseGlowImage
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/MnchKmmaK.webp"
            />
            <BuyLicenseLogo>
              <img loading="lazy" decoding="async" src="/logo.png" />
            </BuyLicenseLogo>
            <OrbitingCircles radius={50} duration={20}>
              <SquareBox>
                <FullSizeSprite src="/assets/landing-page/openrouter-logo.webp" />
              </SquareBox>
              <SquareBox>
                <FullSizeSprite src="/assets/landing-page/mistra-logo.webp" />
              </SquareBox>
              <SquareBox>
                <FullSizeSprite src="/assets/landing-page/meta-logo.webp" />
              </SquareBox>
            </OrbitingCircles>
            <OrbitingCircles radius={100} duration={10} orbitClassName="border-slate-200">
              <SquareBox size="large">
                <FullSizeSprite src="/assets/landing-page/openai-gpt-logo.webp" />
              </SquareBox>
              <SquareBox size="large">
                <FullSizeSprite src="/assets/landing-page/google-gemini-logo.webp" />
              </SquareBox>
              <SquareBox size="large">
                <FullSizeSprite src="/assets/landing-page/claude-logo.webp" />
              </SquareBox>
              <SquareBox size="large">
                <FullSizeSprite src="/assets/landing-page/deepseek-logo.webp" />
              </SquareBox>
            </OrbitingCircles>
            <OrbitingCircles radius={150} duration={25} orbitClassName="border-slate-100">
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
          <LandingFeatureFigure>
            <img loading="lazy" decoding="async" src="/assets/landing-page/no-monthly-fee.webp" />
          </LandingFeatureFigure>
        </FeatureCard>
        <ImageFeatureCard
          title={_({
            id: "AqvbUg" /* Privacy-first local storage */,
          })}
          description={_({
            id: "iz6kHk" /* All your data remains securely stored on your device. Zero data collection or transmission... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center h-fit w-fit mx-auto"
          imageUrl="/assets/landing-page/privacy-first-local-storage-chat.webp"
          imageAlt={_({
            id: "895Ba6" /* Privacy-first local storage UI chat app */,
          })}
        />
        <ImageFeatureCard
          title={_({
            id: "Q9JgY7" /* Best-in-class powerful features */,
          })}
          description={_({
            id: "7K1Yjn" /* Complete suite of professional tools featuring Project settings, Canvas editors, Artifacts... */,
          })}
          contentSectionClassName="overflow-hidden mx-auto w-fit"
          imageUrl="/assets/landing-page/many-powerful-features.webp"
          imageAlt={_({
            id: "Q9JgY7" /* Best-in-class powerful features */,
          })}
        />
        <ImageFeatureCard
          title={_({
            id: "lMdUc4" /* Comprehensive AI Agent builder */,
          })}
          description={_({
            id: "qdbGgI" /* Design custom AI agents, develop plugins, and create prompts. Seamlessly integrate with yo... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center"
          imageUrl="/assets/landing-page/smart-ai-agents.webp"
          imageAlt={_({
            id: "vCiOeW" /* Create smart AI Agents */,
          })}
        />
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
              <Box w="250px" aspect="1158/280" key={index}>
                <img loading="lazy" decoding="async" src={`/assets/landing-page/${item}.webp`} />
              </Box>
            ))}
          </AnimatedList>
        </FeatureCard>
      </FeatureGrid>
    </LandingSection>
  );
}
