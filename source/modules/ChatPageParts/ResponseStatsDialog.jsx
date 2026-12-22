import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { formatTokenCount } from "../ChatPage.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
export function ResponseStatsDialog({
  open,
  setOpen,
  response,
  modelInfo,
  showCostEstimation,
}) {
  let tokenUsage = response?.tokenUsage || {},
    messages = response?.messages || [],
    createdAt =
      messages.filter((message) => message.role === "user")[0]?.createdAt ||
      messages[0]?.createdAt,
    value = messages
      .filter((message) => message.role === "assistant")
      .slice(-1)[0],
    createdAt2 = value?.createdAt || messages[messages.length - 1]?.createdAt,
    title = response?.combined
      ? i18n._({
          id: "C5ATQG",
        })
      : modelInfo?.title || response?.model;
  return (
    <AppDialog
      data-element-id="multi-response-stats-dialog"
      open={open}
      setOpen={setOpen}
      wide2={true}
      position="top"
    >
      <Stack space="4">
        <h1 className="text-xl font-bold">{title}</h1>
        <Stack layout="column" align="start" justify="center" gap="8">
          <Stack layout="column" gap="2">
            {createdAt ? (
              <Stack
                className="text-slate-500 dark:text-slate-400"
                layout="row"
                align="center"
                gap="2"
              >
                <span>
                  <Trans id="YeUQpx" />:
                </span>
                <Text weight="medium" tone="strong">
                  {new Date(createdAt).toLocaleString()}
                </Text>
              </Stack>
            ) : null}
            {createdAt2 ? (
              <Stack
                className="text-slate-500 dark:text-slate-400"
                layout="row"
                align="center"
                gap="2"
              >
                <span className="min-w-[71px]">
                  <Trans id="JGvwnU" />:
                </span>
                <Text weight="medium" tone="strong">
                  {new Date(createdAt2).toLocaleString()}
                </Text>
              </Stack>
            ) : null}
          </Stack>
          <Stack fullWidth space="2">
            <Text as="h2" className="tracking-tight" weight="medium">
              <Trans id="2NbyY_" />
            </Text>
            <ResponsiveGrid
              columns={{
                base: 2,
                md: 3,
              }}
              gap={2}
            >
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                  <Trans id="X4STYl" />
                </Text>
                <Text as="p" tone="strong" weight="semibold" scale="base">
                  {
                    messages.filter(
                      (message) => message && message.role !== "system",
                    ).length
                  }
                </Text>
              </Stack>
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                  <Trans id="vXYLWC" />
                </Text>
                <Text as="p" tone="strong" weight="semibold" scale="base">
                  {formatTokenCount(tokenUsage.totalTokens)}{" "}
                  <Text scale="xs" className="font-normal" tone="soft">
                    <Trans id="RMz1kh" />
                  </Text>
                </Text>
              </Stack>
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                  <Trans id="22YcmH" />
                </Text>
                <Text as="p" tone="strong" weight="semibold" scale="base">
                  {formatTokenCount(tokenUsage.totalCachedTokens)}
                </Text>
              </Stack>
              {tokenUsage.totalReasoningTokens ? (
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="uv692r" />
                  </Text>
                  <Text as="p" tone="strong" weight="semibold" scale="base">
                    {formatTokenCount(tokenUsage.totalReasoningTokens)}
                  </Text>
                </Stack>
              ) : null}
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                  <Trans id="ytTeWV" />
                </Text>
                <Text as="p" tone="strong" weight="semibold" scale="base">
                  {formatBytes(JSON.stringify(response || {}).length)}
                </Text>
              </Stack>
              {showCostEstimation && tokenUsage.totalCostUSD > 0 ? (
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" scale="sm" tone="soft" layout="row" gap="1">
                    <Trans id="OPndva" />
                  </Text>
                  <Stack
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "8MKAc9",
                    })}
                    layout="row"
                    align="center"
                    gap="1"
                    fitWidth
                    cursor="default"
                    weight="semibold"
                    textSize="base"
                  >
                    <Text tone="strong">{`$${(tokenUsage.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                    <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                  </Stack>
                </Stack>
              ) : null}
            </ResponsiveGrid>
          </Stack>
        </Stack>
      </Stack>
    </AppDialog>
  );
}
