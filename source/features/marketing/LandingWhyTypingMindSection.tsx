import type { Translate } from "../../shared/types";

import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import { FeatureGrid } from "./FeatureGrid.tsx";
import { FeatureCard } from "./FeatureCard.tsx";
import { AnimatedList } from "./AnimatedList.tsx";
import { Trans } from "@lingui/react";
import { OrbitingCircles } from "./OrbitingCircles.tsx";

import { SquareBox } from "./ui/SquareBox.tsx";
import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { FullSizeSprite } from "./ui/FullSizeSprite.tsx";
import { LandingSection } from "./ui/LandingSection.tsx";
import { SmallSpriteBox } from "./ui/SmallSpriteBox.tsx";

import type { MouseEvent } from "react";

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
      <div className="h-full aspect-square">
        <img loading="lazy" decoding="async" src={imageUrl} alt={imageAlt} />
      </div>
    </FeatureCard>
  );
}

interface LandingWhyTypingMindSectionProps {
  openBuyDialog: (event: MouseEvent<any>) => void;
  ctaText: boolean | undefined;
  translate: Translate;
}

export function LandingWhyTypingMindSection({
  openBuyDialog,
  ctaText,
  translate,
}: LandingWhyTypingMindSectionProps) {
  return (
    <LandingSection className="sm:space-y-16">
      <div className="flex flex-col items-center mx-auto gap-4">
        <GradientDotBadge>
          <Trans id="Why TypingMind" />
        </GradientDotBadge>
        <h2 className="text-center text-3xl font-semibold sm:text-5xl">
          <Trans
            id="The all-in-one platform for <0> AI chats</0>"
            components={{
              0: <span className="inline-block" />,
            }}
          />
        </h2>
        <p className="text-slate-700 text-base">
          <Trans id="More than 20,641+ customers have set up their own personal AI workspaces." />
        </p>
        <LandingBuyLicenseButton
          placement="customer-count"
          ctaText={ctaText}
          onClick={openBuyDialog}
          defaultLabel={translate("Get a lifetime license")}
        />
      </div>
      <FeatureGrid>
        <FeatureCard
          title={translate("Multi AI chat models")}
          description={translate(
            "Access ChatGPT, Claude, Gemini, and any LLMs through a single interface. Seamlessly switch between different AI providers as needed.",
          )}
          contentSectionClassName="flex items-center justify-center mx-auto overflow-hidden w-full h-full"
          className="col-span-1 overflow-hidden"
        >
          <div className="flex items-center justify-center relative w-[400px] aspect-square">
            <img
              className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/MnchKmmaK.webp"
            />
            <span className="h-8 w-8 rounded-lg relative z-10 overflow-hidden">
              <img loading="lazy" decoding="async" src="/logo.png" />
            </span>
            <OrbitingCircles radius={50} duration={20} orbitClassName="w-[100px] border-slate-300">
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
            <OrbitingCircles radius={100} duration={10} orbitClassName="w-[200px] border-slate-200">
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
            <OrbitingCircles radius={150} duration={25} orbitClassName="w-[300px] border-slate-100">
              <SmallSpriteBox>
                <FullSizeSprite src="/assets/landing-page/replit-logo.webp" />
              </SmallSpriteBox>
              <SmallSpriteBox>
                <FullSizeSprite src="/assets/landing-page/qwen-logo.webp" />
              </SmallSpriteBox>
            </OrbitingCircles>
          </div>
        </FeatureCard>
        <FeatureCard
          title={translate("No monthly fee, no usage limit")}
          className="col-span-1"
          description={translate(
            "Bring your own API keys and only pay for actual usage. No recurring fees, subscriptions, or limitations on your usage.",
          )}
          contentSectionClassName="overflow-hidden h-fit"
        >
          <div className="w-2/3 aspect-square overflow-hidden mx-auto">
            <img loading="lazy" decoding="async" src="/assets/landing-page/no-monthly-fee.webp" />
          </div>
        </FeatureCard>
        <ImageFeatureCard
          title={translate("Privacy-first local storage")}
          description={translate(
            "All your data remains securely stored on your device. Zero data collection or transmission for AI model training purposes.",
          )}
          contentSectionClassName="overflow-hidden flex items-center justify-center h-fit w-fit mx-auto"
          imageUrl="/assets/landing-page/privacy-first-local-storage-chat.webp"
          imageAlt={translate("Privacy-first local storage UI chat app")}
        />
        <ImageFeatureCard
          title={translate("Best-in-class powerful features")}
          description={translate(
            "Complete suite of professional tools featuring Project settings, Canvas editors, Artifacts, and beyond.",
          )}
          contentSectionClassName="overflow-hidden mx-auto w-fit"
          imageUrl="/assets/landing-page/many-powerful-features.webp"
          imageAlt={translate("Best-in-class powerful features")}
        />
        <ImageFeatureCard
          title={translate("Comprehensive AI Agent builder")}
          description={translate(
            "Design custom AI agents, develop plugins, and create prompts. Seamlessly integrate with your existing data infrastructure.",
          )}
          contentSectionClassName="overflow-hidden flex items-center justify-center"
          imageUrl="/assets/landing-page/smart-ai-agents.webp"
          imageAlt={translate("Create smart AI Agents")}
        />
        <FeatureCard
          title={translate("Flexible integration via plugins")}
          className="col-span-1"
          contentSectionClassName="h-full overflow-hidden flex justify-center mx-auto my-6 mx-4"
          description={translate(
            "Enhance functionality by connecting your preferred tools and data sources through our comprehensive plugin systems.",
          )}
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
                <img loading="lazy" decoding="async" src={`/assets/landing-page/${item}.webp`} />
              </div>
            ))}
          </AnimatedList>
        </FeatureCard>
      </FeatureGrid>
    </LandingSection>
  );
}
