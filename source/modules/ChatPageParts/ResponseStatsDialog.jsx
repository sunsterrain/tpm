import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { formatTokenCount } from "../ChatPage.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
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
      messages.filter((message) => "user" === message.role)[0]?.createdAt ||
      messages[0]?.createdAt,
    value = messages
      .filter((message) => "assistant" === message.role)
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
        <Stack layout="column" align="start" justify="center" className="gap-8">
          <Stack layout="column" gap="2">
            {createdAt ? (
              <Stack
                layout="row"
                align="center"
                gap="2"
                className="text-slate-500 dark:text-slate-400"
              >
                <span>
                  <Trans id="YeUQpx" />:
                </span>
                <Text as="span" tone="strong" weight="medium">
                  {new Date(createdAt).toLocaleString()}
                </Text>
              </Stack>
            ) : null}
            {createdAt2 ? (
              <Stack
                layout="row"
                align="center"
                gap="2"
                className="text-slate-500 dark:text-slate-400"
              >
                <span className="min-w-[71px]">
                  <Trans id="JGvwnU" />:
                </span>
                <Text as="span" tone="strong" weight="medium">
                  {new Date(createdAt2).toLocaleString()}
                </Text>
              </Stack>
            ) : null}
          </Stack>
          <Stack space="2" fullWidth>
            <Text as="h2" weight="medium" className="tracking-tight">
              <Trans id="2NbyY_" />
            </Text>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                  <Trans id="X4STYl" />
                </Text>
                <Text as="p" tone="strong" scale="base" weight="semibold">
                  {
                    messages.filter(
                      (message) => message && "system" !== message.role,
                    ).length
                  }
                </Text>
              </Stack>
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                  <Trans id="vXYLWC" />
                </Text>
                <Text as="p" tone="strong" scale="base" weight="semibold">
                  {formatTokenCount(tokenUsage.totalTokens)}{" "}
                  <Text
                    as="span"
                    tone="soft"
                    scale="xs"
                    className="font-normal"
                  >
                    <Trans id="RMz1kh" />
                  </Text>
                </Text>
              </Stack>
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                  <Trans id="22YcmH" />
                </Text>
                <Text as="p" tone="strong" scale="base" weight="semibold">
                  {formatTokenCount(tokenUsage.totalCachedTokens)}
                </Text>
              </Stack>
              {tokenUsage.totalReasoningTokens ? (
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                    <Trans id="uv692r" />
                  </Text>
                  <Text as="p" tone="strong" scale="base" weight="semibold">
                    {formatTokenCount(tokenUsage.totalReasoningTokens)}
                  </Text>
                </Stack>
              ) : null}
              <Stack surface="panel" layout="column" gap="2">
                <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                  <Trans id="ytTeWV" />
                </Text>
                <Text as="p" tone="strong" scale="base" weight="semibold">
                  {formatBytes(JSON.stringify(response || {}).length)}
                </Text>
              </Stack>
              {showCostEstimation && tokenUsage.totalCostUSD > 0 ? (
                <Stack surface="panel" layout="column" gap="2">
                  <Text as="p" tone="soft" scale="sm" layout="row" gap="1">
                    <Trans id="OPndva" />
                  </Text>
                  <div
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "8MKAc9",
                    })}
                    className="flex items-center gap-1 w-fit cursor-default font-semibold text-base"
                  >
                    <Text
                      as="span"
                      tone="strong"
                    >{`$${(tokenUsage.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</Text>
                    <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                  </div>
                </Stack>
              ) : null}
            </div>
          </Stack>
        </Stack>
      </Stack>
    </AppDialog>
  );
}
