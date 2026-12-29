import type { Translate } from "../../shared/types";
import { LandingBuyLicenseButton } from "./LandingBuyLicenseButton.tsx";
import { FeatureGrid } from "./FeatureGrid.tsx";
import { FeatureCard } from "./FeatureCard.tsx";
import { PromptCachingPreview } from "../models/PromptCachingPreview.tsx";
import { TemporaryChatPreview } from "../chat/conversation/TemporaryChatPreview.tsx";
import { SalesDataChatPreview } from "./SalesDataChatPreview.tsx";
import { Trans } from "@lingui/react";
import { ModelComparisonDemo } from "./ModelComparisonDemo.tsx";
import { ConnectorSetupDemo } from "./ConnectorSetupDemo.tsx";
import { AlternatingArrows } from "./AlternatingArrows.tsx";
import { DeepResearchDemo } from "./DeepResearchDemo.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { InlineRow } from "../../shared/ui/InlineRow.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEvent, ComponentProps } from "react";

function ReviewsPanel(props: StackProps) {
  return <Stack padding="4" paddingSm="8" className="rounded-[30px]" space="10" {...props} />;
}

function ReviewsHeaderGrid(props: ComponentProps<typeof ResponsiveGrid>) {
  return <ResponsiveGrid gap={10} justify="between" className="max-w-6xl" mx="auto" {...props} />;
}

function ReviewsHeading(props: ComponentProps<typeof Heading>) {
  return <Heading layout="start" className="text-5xl sm:text-6xl" weight="semibold" {...props} />;
}

interface LandingReviewsSectionProps {
  _: Translate;
  openBuyDialog: (event: MouseEvent<any>) => void;
  ctaText: boolean | undefined;
}

export function LandingReviewsSection({ _, openBuyDialog, ctaText }: LandingReviewsSectionProps) {
  return (
    <Stack as="section" space="10">
      <ReviewsPanel
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #e6f4ff 20%, #cce7ff 30%, #99d1ff 50%, #66baff 70%, #339cff 90%, #0080ff 100%)",
        }}
      >
        <ReviewsHeaderGrid
          columns={{
            base: 1,
            "@700": 2,
          }}
        >
          <Column gap="4">
            <ReviewsHeading>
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
            </ReviewsHeading>
          </Column>
          <Column cursor="default" textAlign="start" gap="2">
            <Text w="24" block noShrink>
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/five-stars-trustpilot.svg"
              />
            </Text>
            <Text as="blockquote" tone="slate-800" scale="base" leading="6" tracking="tight">
              {
                "My experience with TypingMind has been nothing but excellent... It is easy to use for the novice user and"
              }{" "}
              <b>has powerful features for advanced users.</b>
            </Text>
            <InlineRow gap="2" scale="sm">
              <Text as="cite" tone="captionSlate" className="not-italic">
                — Brad Nickel
              </Text>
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
        </ReviewsHeaderGrid>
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
      </ReviewsPanel>
      <CenteredRow mx="auto" fullWidth>
        <LandingBuyLicenseButton
          placement="deep-research"
          ctaText={ctaText}
          onClick={openBuyDialog}
        />
      </CenteredRow>
    </Stack>
  );
}
