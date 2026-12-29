import { tooltip } from "../../../shared/ui/tooltip.ts";
import { EstimatedCostPanel } from "./EstimatedCostPanel.tsx";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { StatPanel } from "../ui/StatPanel.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Panel } from "../ui/Panel.tsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";
import { Paragraph } from "../../../shared/ui/Paragraph.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { i18n as CoreI18n } from "@lingui/core";
import { HintIcon } from "../ui/HintIcon.tsx";
import { InfoHintIcon } from "./ChatInfoPanelElements.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { formatBytes } from "../../../shared/utils/text.ts";
import type { Message, Model } from "../../../shared/types";

interface ChatStatisticsProps {
  allMessages: Message[];
  getLocaleString: (count: number | null | undefined) => any;
  totalTokens: number | null | undefined;
  estimatedCost: any;
  modelInfo: Model | undefined;
  promptCachingEnabled: boolean;
  isTemporaryChat: boolean | undefined;
  count: number;
  showCostEstimation: boolean | undefined;
}

export function ChatStatistics({
  allMessages,
  getLocaleString,
  totalTokens,
  estimatedCost,
  modelInfo,
  promptCachingEnabled,
  isTemporaryChat,
  count,
  showCostEstimation,
}: ChatStatisticsProps) {
  return (
    <Stack fullWidth space="2">
      <Heading tracking="tight" weight="medium">
        <Trans id="2NbyY_" /* Statistics */ />
      </Heading>
      <ResponsiveGrid columns={2} gap={2}>
        <StatPanel title={<Trans id="X4STYl" /* Total messages */ />}>
          {(allMessages || []).filter((item) => item.role !== "system").length}
        </StatPanel>
        <StatPanel title={<Trans id="vXYLWC" /* Total tokens spent */ />}>
          {getLocaleString(totalTokens)}{" "}
          <Text scale="xs" weight="normal" tone="soft">
            <Trans id="RMz1kh" /* (estimated) */ />
          </Text>
        </StatPanel>
        <Panel layout="column" gap="2">
          <StatLabel>
            <Trans id="22YcmH" /* Total tokens cached */ />
          </StatLabel>
          {estimatedCost?.totalCachedTokens ? (
            <Paragraph tone="strong" weight="semibold" scale="base">
              {getLocaleString(estimatedCost?.totalCachedTokens)}
            </Paragraph>
          ) : modelInfo!.promptCachingSupported ? (
            promptCachingEnabled ? (
              <Row
                {...tooltip(
                  CoreI18n._({
                    id: "V-yWeE" /* Caching is supported but not yet activated for this chat. Some models requires a minimum n... */,
                  }),
                )}
                fitWidth
                cursor="default"
                justify="start"
                gap="1"
                tone="soft"
              >
                <Trans id="NoNwIX" /* Inactive */ />
                <HintIcon />
              </Row>
            ) : (
              <Row
                {...tooltip(
                  CoreI18n._({
                    id: "offBHa" /* Caching not enabled for this chat. */,
                  }),
                )}
                fitWidth
                cursor="default"
                weight="semibold"
                textSize="base"
                justify="start"
                gap="1"
                tone="soft"
              >
                0
                <HintIcon />
              </Row>
            )
          ) : (
            <Row
              {...tooltip(
                CoreI18n._({
                  id: "WoAd6M" /* Model does not support prompt caching. */,
                }),
              )}
              fitWidth
              cursor="default"
              weight="semibold"
              textSize="base"
              justify="start"
              gap="1"
              tone="soft"
            >
              0
              <InfoHintIcon />
            </Row>
          )}
        </Panel>
        {estimatedCost?.totalReasoningTokens ? (
          <StatPanel title={<Trans id="uv692r" /* Reasoning tokens */ />}>
            {getLocaleString(estimatedCost?.totalReasoningTokens)}
          </StatPanel>
        ) : null}
        {isTemporaryChat ? null : (
          <Panel layout="column" gap="2">
            <StatLabel>
              <Trans id="ytTeWV" /* Estimated size */ />
            </StatLabel>
            <Box tone="strong" textSize="base" weight="semibold">
              {count ? formatBytes(count) : 0}
            </Box>
          </Panel>
        )}
        {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
          <EstimatedCostPanel totalCostUSD={estimatedCost.totalCostUSD} />
        ) : null}
      </ResponsiveGrid>
    </Stack>
  );
}
