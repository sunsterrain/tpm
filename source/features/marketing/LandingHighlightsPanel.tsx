import { LandingRingBadge } from "./ui/LandingRingBadge.tsx";
import { GradientDot } from "./ui/GradientDot.tsx";
import { Trans, useLingui } from "@lingui/react";
import { LandingFeatureTabs } from "./LandingFeatureTabs.tsx";

import type { MouseEvent } from "react";

interface LandingHighlightsPanelProps {
  ctaText: boolean | undefined;
  openBuyDialog: (event: MouseEvent<any>) => void;
}

export function LandingHighlightsPanel({ ctaText, openBuyDialog }: LandingHighlightsPanelProps) {
  const { _: translate } = useLingui();
  return (
    <div className="px-4 sm:px-6 lg:px-8 mx-auto space-y-8">
      <LandingRingBadge className="mx-auto">
        <GradientDot />
        <Trans id="Highlights" />
      </LandingRingBadge>
      <LandingFeatureTabs
        ctaText={ctaText}
        onBuyClick={openBuyDialog}
        title={
          <>
            <Trans
              id="Build smart <0> AI agents</0>"
              components={{
                0: <span className="inline-block" />,
              }}
            />
          </>
        }
        items={[
          {
            text: translate("Add your training files"),
            description: translate(
              "Upload documents, PDFs, or text files to train your AI agent with custom knowledge. Your agent will learn from these materials to provide more accurate and contextual responses.",
            ),
            image: "/assets/landing-page/upload-documents-for-ai-agents.webp",
          },
          {
            text: translate("Fetch real-time data with dynamic APIs"),
            description: translate(
              "Connect your agent to live data sources through APIs. Enable real-time information access for up-to-date responses and dynamic interaction with external services.",
            ),
            image:
              "/assets/landing-page/fetch-real-time-data-with-dynamic-context-via-api-for-ai-agents.webp",
          },
          {
            text: translate("Interact with other systems via plugins"),
            description: translate(
              "Use plugins to boost AI agents with advanced skills like sending Slack notifications, accessing your Google Calendar accounts, or interacting with other systems.",
            ),
            image: "/assets/landing-page/connect-plugins-for-ai-agents.webp",
          },
          {
            text: translate("Assign any LLM for the agents"),
            description: translate(
              "Designate a specific AI model to the agent, along with instructions and a custom prompt. Let it solve specific tasks.",
            ),
            image: "/assets/landing-page/assign-any-llms-for-ai-agents.webp",
          },
          {
            text: translate("Prompt chaining"),
            description: translate(
              "Create multi-step prompt chains that tag multiple AI agents into the flow. Each agent can have its own model, parameters, dynamic context, system prompt, plugins, etc., to help you with repetitive tasks.",
            ),
            image: "/assets/landing-page/ai-agents-promt-chaining.webp",
          },
          {
            text: translate("Add a voice for the agent"),
            description: translate(
              "Give your AI agent a voice with text-to-speech capabilities. Enable natural voice interactions for a more engaging and accessible user experience.",
            ),
            image: "/assets/landing-page/add-text-to-speech-to-ai-agents.webp",
          },
          {
            text: translate("Over 50 pre-built specialized AI Agents"),
            description: translate(
              "Enjoy our ready-to-use AI agents built for specific tasks with necessary plugins like Pro Coder, Market Researcher, and Data Analyst, and beyond.",
            ),
            image: "/assets/landing-page/over-50-pre-built-agents.webp",
          },
        ]}
      />
    </div>
  );
}
