import { formatTokenCount } from "../generation/formatTokenCount.js";
import { formatBytes } from "../../../shared/utils/text.js";
import { AppDialog } from "../../../shared/ui/Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../../../shared/ui/Stack.jsx";
import { Column } from "../../../shared/ui/Column.jsx";
import { Panel } from "../../../shared/ui/Panel.jsx";
import { Row } from "../../../shared/ui/Row.jsx";
import { Text } from "../../../shared/ui/Text.jsx";
import { Heading } from "../../../shared/ui/Heading.jsx";
import { ResponsiveGrid } from "../../../shared/ui/ResponsiveGrid.jsx";
import { StatPanel } from "../../../shared/ui/blocks/StatPanel.jsx";
import { MutedHintIcon } from "../../../shared/ui/icons/MutedHintIcon.jsx";
import { StatHeadingRow } from "../../../shared/ui/layout/StatHeadingRow.jsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.jsx";

export function ResponseStatsDialog({
  open,
  setOpen,
  response,
  modelInfo,
  showCostEstimation,
}) {
  const tokenUsage = response?.tokenUsage || {};
  const messages = response?.messages || [];
  const createdAt =
    messages.filter((message) => message.role === "user")[0]?.createdAt ||
    messages[0]?.createdAt;
  const message = messages
    .filter((message) => message.role === "assistant")
    .slice(-1)[0];
  const createdAt2 =
    message?.createdAt || messages[messages.length - 1]?.createdAt;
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
      extraWide={true}
      position="top"
    >
      <Stack space="4">
        <h1 className="text-xl font-bold">{title}</h1>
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
            {createdAt2 ? (
              <Row tone="soft" gap="2">
                <span className="min-w-[71px]">
                  <Trans id="JGvwnU" /* Last used */ />:
                </span>
                <Text weight="medium" tone="strong">
                  {new Date(createdAt2).toLocaleString()}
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
                {
                  messages.filter(
                    (message) => message && message.role !== "system",
                  ).length
                }
              </StatPanel>
              <StatPanel title={<Trans id="vXYLWC" /* Total tokens spent */ />}>
                {formatTokenCount(tokenUsage.totalTokens)}{" "}
                <Text scale="xs" weight="normal" tone="soft">
                  <Trans id="RMz1kh" /* (estimated) */ />
                </Text>
              </StatPanel>
              <StatPanel
                title={<Trans id="22YcmH" /* Total tokens cached */ />}
              >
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
                <Panel layout="column" gap="2">
                  <StatLabel>
                    <Trans id="OPndva" /* Estimated cost */ />
                  </StatLabel>
                  <StatHeadingRow
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "8MKAc9" /* Cost are estimated and will not be 100% accurate. Please refer to the billing section of y... */,
                    })}
                  >
                    <Text tone="strong">{`$${(tokenUsage.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                    <MutedHintIcon />
                  </StatHeadingRow>
                </Panel>
              ) : null}
            </ResponsiveGrid>
          </Stack>
        </Column>
      </Stack>
    </AppDialog>
  );
}
