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

import type { MouseEvent } from "react";

interface LandingReviewsSectionProps {
  translate: Translate;
  openBuyDialog: (event: MouseEvent<any>) => void;
  ctaText: boolean | undefined;
}

export function LandingReviewsSection({
  translate,
  openBuyDialog,
  ctaText,
}: LandingReviewsSectionProps) {
  return (
    <section className="space-y-10">
      <div
        className="p-4 sm:p-8 rounded-[30px] space-y-10"
        style={{
          background:
            "linear-gradient(180deg, #ffffff 0%, #e6f4ff 20%, #cce7ff 30%, #99d1ff 50%, #66baff 70%, #339cff 90%, #0080ff 100%)",
        }}
      >
        <div className="grid grid-cols-1 @[700px]:grid-cols-2 gap-10 justify-between mx-auto max-w-6xl">
          <div className="flex flex-col gap-4">
            <h2 className="text-start text-5xl sm:text-6xl font-semibold">
              <Trans
                id="Built for <0>pro users</0>"
                components={{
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
            </h2>
          </div>
          <div className="flex flex-col cursor-default text-start gap-2">
            <span className="w-24 block shrink-0">
              <img
                loading="lazy"
                decoding="async"
                src="/assets/landing-page/five-stars-trustpilot.svg"
              />
            </span>
            <blockquote className="text-slate-800 text-base leading-6 tracking-tight">
              {
                "My experience with TypingMind has been nothing but excellent... It is easy to use for the novice user and"
              }{" "}
              <b>has powerful features for advanced users.</b>
            </blockquote>
            <span className="flex items-center gap-2 text-sm">
              <cite className="text-slate-600 not-italic">— Brad Nickel</cite>
              <a
                data-element-id="landing-trustpilot-review-link"
                href="https://www.trustpilot.com/reviews/65da3b4692c1f432e0f9f207"
                target="_blank"
              >
                <span className="w-20 block">
                  <img
                    loading="lazy"
                    decoding="async"
                    src="/assets/landing-page/trustpilot-logo.webp"
                  />
                </span>
              </a>
            </span>
          </div>
        </div>
        <FeatureGrid className="grid-cols-1 @[600px]:grid-cols-2 @[1000px]:grid-cols-6 auto-rows-[23rem]">
          <FeatureCard
            title={translate("Multi-model parallel chats")}
            description={translate(
              "Chat with multiple AI models simultaneously, comparing responses and leveraging different model strengths in real-time.",
            )}
            className="@[1000px]:col-span-3"
            contentSectionClassName="overflow-hidden h-fit"
          >
            <ModelComparisonDemo />
          </FeatureCard>
          <FeatureCard
            title={translate("MCP (Model Context Protocol)")}
            description={translate(
              "Connect AI models with external tools and services through Anthropic's standard protocol, expanding capabilities beyond basic chat.",
            )}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <ConnectorSetupDemo />
          </FeatureCard>
          <FeatureCard
            title={translate("Prompt caching")}
            description={translate(
              "Reduce token costs up to 90% and speed up responses by reusing recent prompt context.",
            )}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <PromptCachingPreview />
          </FeatureCard>
          <FeatureCard
            title={translate("Temporary chat sessions")}
            description={translate(
              "Quick conversations that aren't saved to history, perfect for testing ideas and one-off queries.",
            )}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <TemporaryChatPreview />
          </FeatureCard>
          <FeatureCard
            title={translate("Threads & Forked chats")}
            description={translate(
              "Switch versions when editing messages, or fork to another chat for relevant discussion.",
            )}
            className="@[1000px]:col-span-2"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <AlternatingArrows />
          </FeatureCard>
          <FeatureCard
            title={translate("RAG (Retrieval-augmented generation)")}
            description={translate(
              "Upload documents and connect external sources like GitHub, Notion, Google Drive for AI models to access your specific data.",
            )}
            className="@[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <SalesDataChatPreview />
          </FeatureCard>
          <FeatureCard
            title={translate("Deep research")}
            description={translate(
              "Comprehensive research with multi-step analysis, source verification, and detailed report generation beyond basic web search.",
            )}
            className="@[600px]:col-span-2 @[1000px]:col-span-3"
            contentSectionClassName="flex justify-center mx-auto w-full relative overflow-hidden h-fit"
          >
            <DeepResearchDemo />
          </FeatureCard>
        </FeatureGrid>
      </div>
      <div className="flex items-center justify-center mx-auto w-full">
        <LandingBuyLicenseButton
          placement="deep-research"
          ctaText={ctaText}
          onClick={openBuyDialog}
        />
      </div>
    </section>
  );
}
