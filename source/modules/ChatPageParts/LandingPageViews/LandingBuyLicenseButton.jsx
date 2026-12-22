import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { FeatureGrid, FeatureCard, AnimatedList } from "../../ChatPage.jsx";
import { SpriteImage } from "../../i18n/SiteLocaleHook.jsx";
import { Trans } from "@lingui/react";
import { OrbitingCircles } from "../OrbitingCircles.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { DialogHeading } from "../../components/ui/DialogHeading.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { SquareBox20 } from "../../components/common/SquareBox20.jsx";
import { SquareBox40 } from "../../components/common/SquareBox40.jsx";
import { GradientDotBadge } from "../../components/blocks/GradientDotBadge.jsx";
export function LandingBuyLicenseButton({
  p: handleThemedButtonClick,
  ctaText,
  m: callback,
}) {
  return (
    <Stack px="4" pxSm="6" pxLg="8" mx="auto" space="10" spaceSm="16">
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
        <Paragraph className="text-slate-700" scale="base">
          <Trans
            id="T3k0W8" /* More than 20,641+ customers have set up their own personal AI workspaces. */
          />
        </Paragraph>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="customer-count"
          onClick={handleThemedButtonClick}
          className="group w-fit"
        >
          {ctaText ||
            callback({
              id: "Wc4YZZ" /* Get a lifetime license */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </Column>
      <FeatureGrid>
        <FeatureCard
          title={callback({
            id: "hOiMDD" /* Multi AI chat models */,
          })}
          description={callback({
            id: "8EPs3C" /* Access ChatGPT, Claude, Gemini, and any LLMs through a single interface. Seamlessly switch... */,
          })}
          contentSectionClassName="flex items-center justify-center mx-auto overflow-hidden w-full h-full"
          className="col-span-1 overflow-hidden"
        >
          <CenteredRow position="relative" className="w-[400px]" squareAspect>
            <img
              loading="lazy"
              decoding="async"
              className="absolute self-center mx-auto inset-0 w-[300px] aspect-square -z-0 opacity-30"
              src="/assets/landing-page/MnchKmmaK.webp"
            />
            <span className="w-8 h-8 rounded-lg overflow-hidden relative z-10">
              <img loading="lazy" decoding="async" src="/logo.png" />
            </span>
            <OrbitingCircles radius={50} duration={20}>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/openrouter-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/mistra-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
              <SquareBox20>
                <SpriteImage
                  src="/assets/landing-page/meta-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox20>
            </OrbitingCircles>
            <OrbitingCircles
              radius={100}
              duration={10}
              orbitClassName="border-slate-200"
            >
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/openai-gpt-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/google-gemini-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/claude-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
              <SquareBox40>
                <SpriteImage
                  src="/assets/landing-page/deepseek-logo.webp"
                  className="block w-full h-full"
                />
              </SquareBox40>
            </OrbitingCircles>
            <OrbitingCircles
              radius={150}
              duration={25}
              orbitClassName="border-slate-100"
            >
              <Stack
                className="w-[20px]"
                squareAspect
                rounded="md"
                overflow="hidden"
              >
                <SpriteImage
                  src="/assets/landing-page/replit-logo.webp"
                  className="block w-full h-full"
                />
              </Stack>
              <Stack
                className="w-[20px]"
                squareAspect
                rounded="md"
                overflow="hidden"
              >
                <SpriteImage
                  src="/assets/landing-page/qwen-logo.webp"
                  className="block w-full h-full"
                />
              </Stack>
            </OrbitingCircles>
          </CenteredRow>
        </FeatureCard>
        <FeatureCard
          title={callback({
            id: "VKHfTO" /* No monthly fee, no usage limit */,
          })}
          className="col-span-1"
          description={callback({
            id: "3uPmxM" /* Bring your own API keys and only pay for actual usage. No recurring fees, subscriptions, o... */,
          })}
          contentSectionClassName="overflow-hidden h-fit"
        >
          <Stack className="w-2/3" squareAspect overflow="hidden" mx="auto">
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/no-monthly-fee.webp"
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={callback({
            id: "AqvbUg" /* Privacy-first local storage */,
          })}
          className="col-span-1"
          description={callback({
            id: "iz6kHk" /* All your data remains securely stored on your device. Zero data collection or transmission... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center h-fit w-fit mx-auto"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/privacy-first-local-storage-chat.webp"
              alt={callback({
                id: "895Ba6" /* Privacy-first local storage UI chat app */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={callback({
            id: "Q9JgY7" /* Best-in-class powerful features */,
          })}
          className="col-span-1"
          description={callback({
            id: "7K1Yjn" /* Complete suite of professional tools featuring Project settings, Canvas editors, Artifacts... */,
          })}
          contentSectionClassName="overflow-hidden mx-auto w-fit"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/many-powerful-features.webp"
              alt={callback({
                id: "Q9JgY7" /* Best-in-class powerful features */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={callback({
            id: "lMdUc4" /* Comprehensive AI Agent builder */,
          })}
          className="col-span-1"
          description={callback({
            id: "qdbGgI" /* Design custom AI agents, develop plugins, and create prompts. Seamlessly integrate with yo... */,
          })}
          contentSectionClassName="overflow-hidden flex items-center justify-center"
        >
          <Stack fullHeight squareAspect>
            <img
              loading="lazy"
              decoding="async"
              src="/assets/landing-page/smart-ai-agents.webp"
              alt={callback({
                id: "vCiOeW" /* Create smart AI Agents */,
              })}
            />
          </Stack>
        </FeatureCard>
        <FeatureCard
          title={callback({
            id: "cEQHs-" /* Flexible integration via plugins */,
          })}
          className="col-span-1"
          contentSectionClassName="h-full overflow-hidden flex justify-center mx-auto my-6 mx-4"
          description={callback({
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
    </Stack>
  );
}
