import { ArrowRightIcon } from "../../icons/ArrowRightIcon.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import {
  FeatureGrid,
  FeatureCard,
  PromptCachingPreview,
  TemporaryChatPreview,
  SalesDataChatPreview,
} from "../../ChatPage.jsx";
import { Trans } from "@lingui/react";
import { ModelComparisonDemo } from "../ModelComparisonDemo.jsx";
import { ConnectorSetupDemo } from "../ConnectorSetupDemo.jsx";
import { AlternatingArrows } from "../AlternatingArrows.jsx";
import { DeepResearchDemo } from "../DeepResearchDemo.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { ResponsiveGrid } from "../../components/ui/ResponsiveGrid.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Heading } from "../../components/ui/Heading.jsx";
import { InlineRow } from "../../components/ui/InlineRow.jsx";
export function LandingTrustpilotReviewLink({
  m: callback,
  p: handleThemedButtonClick,
  ctaText,
}) {
  return (
    <Stack as="section" space="10">
      <Stack
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #e6f4ff 20%, #cce7ff 30%, #99d1ff 50%, #66baff 70%, #339cff 90%, #0080ff 100%)",
        }}
        padding="4"
        paddingSm="8"
        className="rounded-[30px]"
        space="10"
      >
        <ResponsiveGrid
          columns={{
            base: 1,
            "@700": 2,
          }}
          gap={10}
          justify="between"
          className="max-w-6xl"
          mx="auto"
        >
          <Column gap="4">
            <Heading
              layout="start"
              className="text-5xl sm:text-6xl"
              weight="semibold"
            >
              <Trans
                id="4IY4DM"
                /* Built for <0>pro users</0> */ components={{
                  0: (
                    <span
                      style={{
                        color: "#3b82f6",
                        backgroundImage:
                          "linear-gradient(-45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                        WebkitTextFillColor: "transparent",
                      }}
                      className="bg-clip-text text-transparent inline-block"
                    />
                  ),
                }}
              />
            </Heading>
          </Column>
          <Column cursor="default" textAlign="start" gap="2">
            <Text className="w-24" block noShrink>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/five-stars-trustpilot.svg"
              />
            </Text>
            <blockquote className="text-slate-800 leading-6 text-base tracking-tight">
              {
                "My experience with TypingMind has been nothing but excellent... It is easy to use for the novice user and"
              }{" "}
              <b>has powerful features for advanced users.</b>
            </blockquote>
            <InlineRow gap="2" scale="sm">
              <cite className="text-slate-600 not-italic">— Brad Nickel</cite>
              <a
                data-element-id="landing-trustpilot-review-link"
                href="https://www.trustpilot.com/reviews/65da3b4692c1f432e0f9f207"
                target="_blank"
              >
                <Text className="w-20" block>
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/assets/landing-page/trustpilot-logo.webp"
                  />
                </Text>
              </a>
            </InlineRow>
          </Column>
        </ResponsiveGrid>
        <FeatureGrid className="grid-cols-1 @[600px]:grid-cols-2 @[1000px]:grid-cols-6 auto-rows-[23rem]">
          <FeatureCard
            title={callback({
              id: "G18e0q" /* Multi-model parallel chats */,
            })}
            description={callback({
              id: "njg-BX" /* Chat with multiple AI models simultaneously, comparing responses and leveraging different... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="overflow-hidden h-fit"
          >
            <ModelComparisonDemo />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "ErPvAm" /* MCP (Model Context Protocol) */,
            })}
            description={callback({
              id: "bToK0Y" /* Connect AI models with external tools and services through Anthropic's standard protocol,... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ConnectorSetupDemo />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "g0_9nA" /* Prompt caching */,
            })}
            description={callback({
              id: "Asmfs-" /* Reduce token costs up to 90% and speed up responses by reusing recent prompt context. */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <PromptCachingPreview />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "FhGCGH" /* Temporary chat sessions */,
            })}
            description={callback({
              id: "17Rfx6" /* Quick conversations that aren't saved to history, perfect for testing ideas and one-off qu... */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <TemporaryChatPreview />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "pksnXc" /* Threads & Forked chats */,
            })}
            description={callback({
              id: "UUKw3Y" /* Switch versions when editing messages, or fork to another chat for relevant discussion. */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <AlternatingArrows />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "vRhbf9" /* RAG (Retrieval-augmented generation) */,
            })}
            description={callback({
              id: "FlJbjT" /* Upload documents and connect external sources like GitHub, Notion, Google Drive for AI mod... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <SalesDataChatPreview />
          </FeatureCard>
          <FeatureCard
            title={callback({
              id: "56hzfZ" /* Deep research */,
            })}
            description={callback({
              id: "nYtA-9" /* Comprehensive research with multi-step analysis, source verification, and detailed report... */,
            })}
            className="@[600px]:col-span-2 @[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <DeepResearchDemo />
          </FeatureCard>
        </FeatureGrid>
      </Stack>
      <CenteredRow mx="auto" fullWidth>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="deep-research"
          onClick={handleThemedButtonClick}
          className="group w-fit"
        >
          {ctaText ||
            callback({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <ArrowRightIcon className="group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform h-5 w-5 shrink-0" />
        </ThemedButton>
      </CenteredRow>
    </Stack>
  );
}
