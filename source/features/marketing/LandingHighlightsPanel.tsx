import { LandingSection } from "./ui/LandingSection.tsx";
import { LandingRingBadge } from "./ui/LandingRingBadge.tsx";
import { GradientDot } from "./ui/GradientDot.tsx";
import { Trans, useLingui } from "@lingui/react";
import { LandingFeatureTabs } from "./LandingFeatureTabs.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import type { MouseEvent } from "react";

interface LandingHighlightsPanelProps {
  ctaText: boolean | undefined;
  openBuyDialog: (event: MouseEvent<any>) => void;
}

export function LandingHighlightsPanel({ ctaText, openBuyDialog }: LandingHighlightsPanelProps) {
  const { _ } = useLingui();
  return (
    <LandingSection space="8">
      <LandingRingBadge mx="auto">
        <GradientDot />
        <Trans id="qbgW-C" /* Highlights */ />
      </LandingRingBadge>
      <LandingFeatureTabs
        ctaText={ctaText}
        onBuyClick={openBuyDialog}
        title={
          <>
            <Trans
              id="2GPk5C"
              /* Build smart <0> AI agents</0> */ components={{
                0: <Text inlineBlock />,
              }}
            />
          </>
        }
        items={[
          {
            text: _({
              id: "P3gmzM" /* Add your training files */,
            }),
            description: _({
              id: "dOgvOP" /* Upload documents, PDFs, or text files to train your AI agent with custom knowledge. Your a... */,
            }),
            image: "/assets/landing-page/upload-documents-for-ai-agents.webp",
          },
          {
            text: _({
              id: "2j50A2" /* Fetch real-time data with dynamic APIs */,
            }),
            description: _({
              id: "h9jyeu" /* Connect your agent to live data sources through APIs. Enable real-time information access... */,
            }),
            image:
              "/assets/landing-page/fetch-real-time-data-with-dynamic-context-via-api-for-ai-agents.webp",
          },
          {
            text: _({
              id: "xbmN3R" /* Interact with other systems via plugins */,
            }),
            description: _({
              id: "l2gLAg" /* Use plugins to boost AI agents with advanced skills like sending Slack notifications, acce... */,
            }),
            image: "/assets/landing-page/connect-plugins-for-ai-agents.webp",
          },
          {
            text: _({
              id: "1gfkzT" /* Assign any LLM for the agents */,
            }),
            description: _({
              id: "MECeFr" /* Designate a specific AI model to the agent, along with instructions and a custom prompt. L... */,
            }),
            image: "/assets/landing-page/assign-any-llms-for-ai-agents.webp",
          },
          {
            text: _({
              id: "W8qt-x" /* Prompt chaining */,
            }),
            description: _({
              id: "RErmq8" /* Create multi-step prompt chains that tag multiple AI agents into the flow. Each agent can... */,
            }),
            image: "/assets/landing-page/ai-agents-promt-chaining.webp",
          },
          {
            text: _({
              id: "c3nIan" /* Add a voice for the agent */,
            }),
            description: _({
              id: "7yyLtw" /* Give your AI agent a voice with text-to-speech capabilities. Enable natural voice interact... */,
            }),
            image: "/assets/landing-page/add-text-to-speech-to-ai-agents.webp",
          },
          {
            text: _({
              id: "iQILYA" /* Over 50 pre-built specialized AI Agents */,
            }),
            description: _({
              id: "-WzXb6" /* Enjoy our ready-to-use AI agents built for specific tasks with necessary plugins like Pro... */,
            }),
            image: "/assets/landing-page/over-50-pre-built-agents.webp",
          },
        ]}
      />
    </LandingSection>
  );
}
