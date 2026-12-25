import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { FeatureGrid } from "./FeatureGrid.jsx";
import { FeatureCard } from "./FeatureCard.jsx";
import { PromptCachingPreview } from "../models/PromptCachingPreview.jsx";
import { TemporaryChatPreview } from "../chat/conversation/TemporaryChatPreview.jsx";
import { SalesDataChatPreview } from "./SalesDataChatPreview.jsx";
import { Trans } from "@lingui/react";
import { ModelComparisonDemo } from "./ModelComparisonDemo.jsx";
import { ConnectorSetupDemo } from "./ConnectorSetupDemo.jsx";
import { AlternatingArrows } from "./AlternatingArrows.jsx";
import { DeepResearchDemo } from "./DeepResearchDemo.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { InlineRow } from "../../shared/ui/InlineRow.jsx";
import { SlidingArrowRight } from "../../shared/ui/icons/SlidingArrowRight.jsx";
import {
  BuiltFor0ProUsers0Grid,
  BuiltFor0ProUsers0Heading,
  BuiltFor0ProUsers0Section,
} from "./LandingTrustpilotReviewLinkElements.jsx";

export function LandingTrustpilotReviewLink({
  _,
  p: handleThemedButtonClick,
  ctaText,
}) {
  return (
    <Stack as="section" space="10">
      <BuiltFor0ProUsers0Section
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #e6f4ff 20%, #cce7ff 30%, #99d1ff 50%, #66baff 70%, #339cff 90%, #0080ff 100%)",
        }}
      >
        <BuiltFor0ProUsers0Grid
          columns={{
            base: 1,
            "@700": 2,
          }}
        >
          <Column gap="4">
            <BuiltFor0ProUsers0Heading>
              <Trans
                id="4IY4DM"
                /* Built for <0>pro users</0> */ components={{
                  0: (
                    <Text
                      style={{
                        color: "#3b82f6",
                        backgroundImage:
                          "linear-gradient(-45deg, #3b82f6 33%, #2563eb 39%, #1d4ed8 10%, #1d4ed8 45%)",
                        WebkitTextFillColor: "transparent",
                      }}
                      gradient
                      inlineBlock
                    />
                  ),
                }}
              />
            </BuiltFor0ProUsers0Heading>
          </Column>
          <Column cursor="default" textAlign="start" gap="2">
            <Text w="24" block noShrink>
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
                <Text w="20" block>
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/assets/landing-page/trustpilot-logo.webp"
                  />
                </Text>
              </a>
            </InlineRow>
          </Column>
        </BuiltFor0ProUsers0Grid>
        <FeatureGrid className="grid-cols-1 @[600px]:grid-cols-2 @[1000px]:grid-cols-6 auto-rows-[23rem]">
          <FeatureCard
            title={_({
              id: "G18e0q" /* Multi-model parallel chats */,
            })}
            description={_({
              id: "njg-BX" /* Chat with multiple AI models simultaneously, comparing responses and leveraging different... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="overflow-hidden h-fit"
          >
            <ModelComparisonDemo />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "ErPvAm" /* MCP (Model Context Protocol) */,
            })}
            description={_({
              id: "bToK0Y" /* Connect AI models with external tools and services through Anthropic's standard protocol,... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ConnectorSetupDemo />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "g0_9nA" /* Prompt caching */,
            })}
            description={_({
              id: "Asmfs-" /* Reduce token costs up to 90% and speed up responses by reusing recent prompt context. */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <PromptCachingPreview />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "FhGCGH" /* Temporary chat sessions */,
            })}
            description={_({
              id: "17Rfx6" /* Quick conversations that aren't saved to history, perfect for testing ideas and one-off qu... */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <TemporaryChatPreview />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "pksnXc" /* Threads & Forked chats */,
            })}
            description={_({
              id: "UUKw3Y" /* Switch versions when editing messages, or fork to another chat for relevant discussion. */,
            })}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <AlternatingArrows />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "vRhbf9" /* RAG (Retrieval-augmented generation) */,
            })}
            description={_({
              id: "FlJbjT" /* Upload documents and connect external sources like GitHub, Notion, Google Drive for AI mod... */,
            })}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <SalesDataChatPreview />
          </FeatureCard>
          <FeatureCard
            title={_({
              id: "56hzfZ" /* Deep research */,
            })}
            description={_({
              id: "nYtA-9" /* Comprehensive research with multi-step analysis, source verification, and detailed report... */,
            })}
            className="@[600px]:col-span-2 @[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <DeepResearchDemo />
          </FeatureCard>
        </FeatureGrid>
      </BuiltFor0ProUsers0Section>
      <CenteredRow mx="auto" fullWidth>
        <ThemedButton
          data-element-id="landing-buy-license-button"
          data-element-key="deep-research"
          onClick={handleThemedButtonClick}
          group
          fitWidth
        >
          {ctaText ||
            _({
              id: "6arQoE" /* Get a lifetime license now */,
            })}
          <SlidingArrowRight />
        </ThemedButton>
      </CenteredRow>
    </Stack>
  );
}
