import { Box } from "../../shared/ui/Box.tsx";
import {
  AiCompanyComSection,
  TeamBrowserFrame,
  TeamBrowserBar,
  AiCompanyComRow,
  TeamScreenshots,
} from "./TeamPromotionPanelElements.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { teamHighlights } from "./teamHighlights.tsx";
import { useLingui } from "@lingui/react";

export function TeamPromotionIntroduction({
  inApp,
  activeItem,
}: {
  inApp: boolean;
  activeItem: any;
}) {
  const { _ } = useLingui();
  return (
    <AiCompanyComSection>
      <Stack
        position="relative"
        mx="auto"
        wSm={inApp ? "3/4" : undefined}
        maxWidth={inApp ? undefined : "58rem"}
      >
        <TeamBrowserFrame>
          <TeamBrowserBar>
            <Row gap="1.5">
              <Text box="2.5" rounded="full" className="bg-[#ff5f57]" />
              <Text box="2.5" rounded="full" className="bg-[#febc2e]" />
              <Text box="2.5" rounded="full" className="bg-[#28c840]" />
            </Row>
            <Row gap="1" ms="0.5" className="text-gray-400/70">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={1.8}
              >
                <rect x="3" y="3" width="7" height="7" rx="1.5" />
                <rect x="14" y="3" width="7" height="7" rx="1.5" />
                <rect x="3" y="14" width="7" height="7" rx="1.5" />
                <rect x="14" y="14" width="7" height="7" rx="1.5" />
              </svg>
              <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                <path
                  fillRule="evenodd"
                  d="M5.23 7.21a.75.75 0 011.06.02L10 11.168l3.71-3.938a.75.75 0 111.08 1.04l-4.25 4.5a.75.75 0 01-1.08 0l-4.25-4.5a.75.75 0 01.02-1.06z"
                  clipRule="evenodd"
                />
              </svg>
            </Row>
            <Row gap="2.5" ms="0.5" className="text-gray-300/70">
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </Row>
            <Row grow justify="center" align="none">
              <AiCompanyComRow>
                <svg
                  className="w-2.5 h-2.5 text-gray-400/80 shrink-0"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <rect x="5" y="11" width="14" height="10" rx="2" />
                  <path d="M8 11V7a4 4 0 118 0v4" />
                </svg>
                <Text weight="normal" className="text-gray-600">
                  ai.company.com
                </Text>
              </AiCompanyComRow>
            </Row>
          </TeamBrowserBar>
          <TeamScreenshots
            style={{
              aspectRatio: "3160 / 1496",
            }}
          >
            {teamHighlights.map((item) => (
              <Box
                as="img"
                loading="lazy"
                decoding="async"
                width="3160"
                height="1496"
                alt={_({
                  id: "DKZO1B" /* The comprehensive AI chat solution for teams */,
                })}
                src={`/assets/landing-page/${item.image}`}
                fullWidth
                position="absolute"
                fullHeight
                edges="all"
                transition="opacity"
                duration="300"
                fit="cover"
                opacity={item.name === activeItem!.name ? "full" : "none"}
                key={item.name}
              />
            ))}
          </TeamScreenshots>
        </TeamBrowserFrame>
      </Stack>
    </AiCompanyComSection>
  );
}
