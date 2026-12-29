import {
  PowerfulFeaturesSection,
  ModelsFeatureCard,
  PromptsFeatureCard,
  AgentsFeatureCard,
  PluginsFeatureCard,
  FeatureSquareFigure,
  WideFeatureCard,
  FeatureTopImage,
  VoiceFeatureCard,
  PrivacyFeatureCard,
} from "./LandingPageElements.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { GradientDotBadge } from "./ui/GradientDotBadge.tsx";
import { Trans, useLingui } from "@lingui/react";
import { Text } from "../../shared/ui/Text.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { FeatureGrid } from "./FeatureGrid.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { BottomBannerImage } from "./ui/BottomBannerImage.tsx";
import { LandingSquareFigure } from "./ui/LandingSquareFigure.tsx";
import { SparklesText } from "./SparklesText.tsx";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import type { MouseEvent } from "react";

interface LandingPowerfulFeaturesProps {
  ctaText: boolean | undefined;
  onBuyClick: (event: MouseEvent<any>) => void;
}

export function LandingPowerfulFeatures({ ctaText, onBuyClick }: LandingPowerfulFeaturesProps) {
  const { _ } = useLingui();
  return (
    <PowerfulFeaturesSection>
      <Column gap="4" align="center" justify="center">
        <GradientDotBadge>
          <Trans id="I-dkiT" /* Powerful features */ />
        </GradientDotBadge>
        <Text as="h2" scale="4xl" weight="semibold" textSizeSm="6xl">
          <Trans
            id="z2hWhS"
            /* Bring more value to <0> every token</0> */ components={{
              0: (
                <Text
                  style={{
                    color: "#3b82f6",
                    backgroundImage:
                      "linear-gradient(45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                    WebkitTextFillColor: "transparent",
                  }}
                  gradient
                />
              ),
            }}
          />
        </Text>
        <Paragraph tone="slateBody" scale="base">
          <Trans
            id="CtE3I_" /* Advanced features to give you more control and power, effortlessly doubling your productiv... */
          />
        </Paragraph>
      </Column>
      <FeatureGrid className="@[1000px]:auto-rows-[7.2rem] !gap-6">
        <ModelsFeatureCard
          title={_({
            id: "4_xiC_" /* Artifacts */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "jAc9Ep" /* Generate interactive and editable outputs, from documents and images to more complex codin... */,
          })}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/use-llms-with-artifacts.webp"
              alt={_({
                id: "j6cF6m" /* Use LLMs with artifacts - Generate interactive and editable outputs, from documents and im... */,
              })}
            />
          </Stack>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </ModelsFeatureCard>
        <PromptsFeatureCard
          title={_({
            id: "xS1NB0" /* Project Folders */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "UBfqYL" /* Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
          })}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={_({
                id: "zw0oWl" /* Projects - Build dedicated workspaces with chat history, knowledge bases, API content etc. */,
              })}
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
          title={_({
            id: "AD2cb3" /* Web search */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "XVe84B" /* Access real-time information from the internet to improve accuracy and expand AI knowledge */,
          })}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/using-web-search.webp"
              alt={_({
                id: "2cucmB" /* Using web search - Access current online information with cited sources */,
              })}
            />
          </LandingSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </AgentsFeatureCard>
        <PluginsFeatureCard
          title={_({
            id: "S2nhz7" /* Text-to-speech, Voice input */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "Mieyaz" /* Use voice commands and listen to AI responses */,
          })}
          contentSectionClassName="relative p-4 flex items-center justify-center overflow-hidden h-fit"
        >
          <FeatureSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={_({
                id: "_c9X-N" /* Text-to-speech, Voice input - Use voice commands and listen to AI responses */,
              })}
              src="/assets/landing-page/voice-input-and-text-to-speech.webp"
            />
          </FeatureSquareFigure>
          <BottomBannerImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </PluginsFeatureCard>
        <WideFeatureCard
          title={_({
            id: "y-PYsn" /* Interactive Canvas editor */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "1B_wJd" /* Collaborate with AI on writing and coding beyond basic chat */,
          })}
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
            text={_({
              id: "Zty_IJ" /* Canvas */,
            })}
            className="text-transparent absolute inset-0 self-center"
          />
          <FeatureTopImage
            loading="lazy"
            decoding="async"
            src="/assets/landing-page/NCMncncHusmc.webp"
          />
        </WideFeatureCard>
        <VoiceFeatureCard
          title={_({
            id: "bXZ7F0" /* Chat with documents */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "jJmaRb" /* Securely analyze and discuss uploaded documents */,
          })}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={_({
                id: "R56-t9" /* Chat with documents - Chat with PDFs, images, and more. */,
              })}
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
          title={_({
            id: "vHBIc1" /* Easily manage all chats */,
          })}
          titleClassName="text-xl sm:text-2xl"
          description={_({
            id: "Plp849" /* Organize conversations with search, tags, filter and more */,
          })}
          contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
        >
          <LandingSquareFigure>
            <img
              loading="lazy"
              decoding="async"
              alt={_({
                id: "ar-Mg5" /* Easily manage all chats - Organize conversations with search, tags, filter and more. */,
              })}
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
