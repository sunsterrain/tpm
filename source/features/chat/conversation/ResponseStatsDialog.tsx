import { EstimatedCostPanel } from "./EstimatedCostPanel.tsx";
import { formatTokenCount } from "../generation/formatTokenCount.ts";
import { formatBytes } from "../../../shared/utils/text.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";
import { Row } from "../../../shared/ui/Row.tsx";
import { Text } from "../../../shared/ui/Text.tsx";
import { Heading } from "../../../shared/ui/Heading.tsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.tsx";
import { StatPanel } from "../ui/StatPanel.tsx";
import type { Message, Model } from "../../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface ResponseStatsDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  response: any;
  modelInfo?: Model;
  showCostEstimation: boolean;
}

export function ResponseStatsDialog({
  open,
  setOpen,
  response,
  modelInfo,
  showCostEstimation,
}: ResponseStatsDialogProps) {
  const tokenUsage = response?.tokenUsage || {};
  const messages = response?.messages || [];
  const createdAt =
    messages.filter((message: Message) => message.role === "user")[0]?.createdAt ||
    messages[0]?.createdAt;
  const message = messages.filter((message: Message) => message.role === "assistant").slice(-1)[0];
  const messageCreatedAt = message?.createdAt || messages[messages.length - 1]?.createdAt;
  const title = response?.combined
    ? i18n._({
        id: "C5ATQG" /* Finalized response */,
      })
    : modelInfo?.title || response?.model;
  return (
    <AppDialog
      data-element-id="multi-response-stats-dialog"
      open={open}
      setOpen={setOpen}
      size="xl"
      position="top"
    >
      <Stack space="4">
        <Text as="h1" scale="xl" weight="bold">
          {title}
        </Text>
        <Column align="start" justify="center" gap="8">
          <Column gap="2">
            {createdAt ? (
              <Row tone="soft" gap="2">
                <span>
                  <Trans id="YeUQpx" /* Created at */ />:
                </span>
                <Text weight="medium" tone="strong">
                  {new Date(createdAt).toLocaleString()}
                </Text>
              </Row>
            ) : null}
            {messageCreatedAt ? (
              <Row tone="soft" gap="2">
                <Text minWidth="71px">
                  <Trans id="JGvwnU" /* Last used */ />:
                </Text>
                <Text weight="medium" tone="strong">
                  {new Date(messageCreatedAt).toLocaleString()}
                </Text>
              </Row>
            ) : null}
          </Column>
          <Stack fullWidth space="2">
            <Heading tracking="tight" weight="medium">
              <Trans id="2NbyY_" /* Statistics */ />
            </Heading>
            <ResponsiveGrid
              columns={{
                base: 2,
                md: 3,
              }}
              gap={2}
            >
              <StatPanel title={<Trans id="X4STYl" /* Total messages */ />}>
                {messages.filter((message: Message) => message && message.role !== "system").length}
              </StatPanel>
              <StatPanel title={<Trans id="vXYLWC" /* Total tokens spent */ />}>
                {formatTokenCount(tokenUsage.totalTokens)}{" "}
                <Text scale="xs" weight="normal" tone="soft">
                  <Trans id="RMz1kh" /* (estimated) */ />
                </Text>
              </StatPanel>
              <StatPanel title={<Trans id="22YcmH" /* Total tokens cached */ />}>
                {formatTokenCount(tokenUsage.totalCachedTokens)}
              </StatPanel>
              {tokenUsage.totalReasoningTokens ? (
                <StatPanel title={<Trans id="uv692r" /* Reasoning tokens */ />}>
                  {formatTokenCount(tokenUsage.totalReasoningTokens)}
                </StatPanel>
              ) : null}
              <StatPanel title={<Trans id="ytTeWV" /* Estimated size */ />}>
                {formatBytes(JSON.stringify(response || {}).length)}
              </StatPanel>
              {showCostEstimation && tokenUsage.totalCostUSD > 0 ? (
                <EstimatedCostPanel totalCostUSD={tokenUsage.totalCostUSD} />
              ) : null}
            </ResponsiveGrid>
          </Stack>
        </Column>
      </Stack>
    </AppDialog>
  );
}
