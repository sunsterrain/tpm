import type { ComponentProps, MouseEvent } from "react";
import { FeatureCard } from "./FeatureCard.tsx";

import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { Trans, useLingui } from "@lingui/react";

import { FeatureGrid } from "./FeatureGrid.tsx";

import { BottomBannerImage } from "./ui/BottomBannerImage.tsx";
import { LandingSquareFigure } from "./ui/LandingSquareFigure.tsx";
import { SparklesText } from "./SparklesText.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";

interface LandingPowerfulFeaturesProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingPowerfulFeatures({ ctaText, onBuyClick }: LandingPowerfulFeaturesProps) {
  const { _: translate } = useLingui();
  return (
    <PowerfulFeaturesSection>
      <div className="flex flex-col gap-4 items-center justify-center">
        <GradientDotBadge>
          <Trans id="Powerful features" />
        </GradientDotBadge>
        <h2 className="text-4xl font-semibold sm:text-6xl">
          <Trans
            id="Bring more value to <0> every token</0>"
            components={{
              0: (
                <span
                  style={{
                    color: "#3b82f6",
                    backgroundImage:
                      "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                    WebkitTextFillColor: "transparent",
                  }}
                  className="bg-clip-text text-transparent"
                />
              ),
            }}
          />
        </h2>
        <p className="text-slate-700 text-base">
          <Trans id="Advanced features to give you more control and power, effortlessly doubling your productivity" />
        </p>
      </div>
      <FeatureGrid className="@[1000px]:auto-rows-[7.2rem] !gap-6">
        <ModelsFeatureCard
          title={translate("Artifacts")}
          titleClassName="text-xl sm:text-2xl"
          description={translate(
            "Generate interactive and editable outputs, from documents and images to more complex coding",
          )}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <div className="h-full aspect-square">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/use-llms-with-artifacts.webp"
              alt={translate(
                "Use LLMs with artifacts - Generate interactive and editable outputs, from documents and images to more complex coding",
              )}
            />
          </div>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </ModelsFeatureCard>
        <PromptsFeatureCard
          title={translate("Project Folders")}
          titleClassName="text-xl sm:text-2xl"
          description={translate(
            "Build dedicated workspaces with chat history, knowledge bases, API content etc.",
          )}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={translate(
                "Projects - Build dedicated workspaces with chat history, knowledge bases, API content etc.",
              )}
              src="/assets/landing-page/project-settings-claude-anthropic.webp"
            />
          </LandingSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </PromptsFeatureCard>
        <AgentsFeatureCard
          title={translate("Web search")}
          titleClassName="text-xl sm:text-2xl"
          description={translate(
            "Access real-time information from the internet to improve accuracy and expand AI knowledge",
          )}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/using-web-search.webp"
              alt={translate(
                "Using web search - Access current online information with cited sources",
              )}
            />
          </LandingSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </AgentsFeatureCard>
        <PluginsFeatureCard
          title={translate("Text-to-speech, Voice input")}
          titleClassName="text-xl sm:text-2xl"
          description={translate("Use voice commands and listen to AI responses")}
          contentSectionClassName="relative p-4 flex items-center justify-center overflow-hidden h-fit"
        >
          <div className="w-full mx-auto aspect-square shrink-0">
            <img
              loading="lazy"
              decoding="async"
              alt={translate(
                "Text-to-speech, Voice input - Use voice commands and listen to AI responses",
              )}
              src="/assets/landing-page/voice-input-and-text-to-speech.webp"
            />
          </div>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </PluginsFeatureCard>
        <WideFeatureCard
          title={translate("Interactive Canvas editor")}
          titleClassName="text-xl sm:text-2xl"
          description={translate("Collaborate with AI on writing and coding beyond basic chat")}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/interactive-canvas-editor-chatgpt.webp"
            />
          </LandingSquareFigure>
          <SparklesText
            text={translate("Canvas")}
            className="text-transparent absolute inset-0 self-center"
          />
          <img
            className="w-full overflow-hidden h-48 inset-x-0 absolute z-10 bottom-0"
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </WideFeatureCard>
        <VoiceFeatureCard
          title={translate("Chat with documents")}
          titleClassName="text-xl sm:text-2xl"
          description={translate("Securely analyze and discuss uploaded documents")}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={translate("Chat with documents - Chat with PDFs, images, and more.")}
              src="/assets/landing-page/chat-with-documents.webp"
            />
          </LandingSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </VoiceFeatureCard>
        <PrivacyFeatureCard
          title={translate("Easily manage all chats")}
          titleClassName="text-xl sm:text-2xl"
          description={translate("Organize conversations with search, tags, filter and more")}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={translate(
                "Easily manage all chats - Organize conversations with search, tags, filter and more.",
              )}
              src="/assets/landing-page/easily-manage-chats.webp"
            />
          </LandingSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </PrivacyFeatureCard>
      </FeatureGrid>
      <LandingBuyLicenseButton placement="chat-management" ctaText={ctaText} onClick={onBuyClick} />
    </PowerfulFeaturesSection>
  );
}

function PowerfulFeaturesSection(props: ComponentProps<"div">) {
  return (
    <div
      className="py-32 bg-slate-50 px-4 sm:px-6 lg:px-8 mx-auto space-y-10 sm:space-y-16"
      {...props}
    />
  );
}

type ModelsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function ModelsFeatureCard(props: ModelsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-4"
      {...props}
    />
  );
}

type PromptsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function PromptsFeatureCard(props: PromptsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-1 @[1000px]:col-end-2 @[1000px]:row-start-4 @[1000px]:row-end-7"
      {...props}
    />
  );
}

type AgentsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function AgentsFeatureCard(props: AgentsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-1 @[1000px]:row-end-3"
      {...props}
    />
  );
}

type PluginsFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function PluginsFeatureCard(props: PluginsFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-3 @[1000px]:row-end-5"
      {...props}
    />
  );
}

type WideFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function WideFeatureCard(props: WideFeatureCardProps) {
  return (
    <FeatureCard
      className="group @[600px]:col-span-2 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-1 @[1000px]:row-end-4"
      {...props}
    />
  );
}

type VoiceFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function VoiceFeatureCard(props: VoiceFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-3 @[1000px]:col-end-3 @[1000px]:row-start-4 @[1000px]:row-end-7"
      {...props}
    />
  );
}

type PrivacyFeatureCardProps = Omit<
  WithDefaults<ComponentProps<typeof FeatureCard>, "className">,
  "titleClassName"
> & {
  titleClassName?: string;
};

function PrivacyFeatureCard(props: PrivacyFeatureCardProps) {
  return (
    <FeatureCard
      className="group relative col-span-1 flex flex-col justify-between overflow-hidden rounded border bg-white transform-gpu @[1000px]:col-start-2 @[1000px]:col-end-2 @[1000px]:row-start-5 @[1000px]:row-end-7"
      {...props}
    />
  );
}
