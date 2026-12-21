import { AlertCircleIcon } from "../icons/AlertCircleIcon.jsx";
import { formatTokenCount } from "../ChatPage.jsx";
import { formatBytes } from "../ChatUtilities.jsx";
import { AppDialog } from "../Dialog.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack4 } from "../components/layout/Stack.jsx";
import { Column2 } from "../components/layout/Column.jsx";
import { InfoCard } from "../components/surfaces/Cards.jsx";
import { MutedInlineParagraph } from "../components/text/Muted.jsx";
import { StrongParagraph } from "../components/text/Headings.jsx";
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
      <Stack4>
        <h1 className="text-xl font-bold">{title}</h1>
        <div className="flex items-start justify-center gap-8 flex-col">
          <Column2>
            {createdAt ? (
              <div className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span>
                  <Trans id="YeUQpx" />:
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {new Date(createdAt).toLocaleString()}
                </span>
              </div>
            ) : null}
            {createdAt2 ? (
              <div className="text-slate-500 dark:text-slate-400 flex items-center gap-2">
                <span className="min-w-[71px]">
                  <Trans id="JGvwnU" />:
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {new Date(createdAt2).toLocaleString()}
                </span>
              </div>
            ) : null}
          </Column2>
          <div className="w-full space-y-2">
            <h2 className="tracking-tight font-medium">
              <Trans id="2NbyY_" />
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <InfoCard>
                <MutedInlineParagraph>
                  <Trans id="X4STYl" />
                </MutedInlineParagraph>
                <StrongParagraph>
                  {
                    messages.filter(
                      (message) => message && "system" !== message.role,
                    ).length
                  }
                </StrongParagraph>
              </InfoCard>
              <InfoCard>
                <MutedInlineParagraph>
                  <Trans id="vXYLWC" />
                </MutedInlineParagraph>
                <StrongParagraph>
                  {formatTokenCount(tokenUsage.totalTokens)}{" "}
                  <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                    <Trans id="RMz1kh" />
                  </span>
                </StrongParagraph>
              </InfoCard>
              <InfoCard>
                <MutedInlineParagraph>
                  <Trans id="22YcmH" />
                </MutedInlineParagraph>
                <StrongParagraph>
                  {formatTokenCount(tokenUsage.totalCachedTokens)}
                </StrongParagraph>
              </InfoCard>
              {tokenUsage.totalReasoningTokens ? (
                <InfoCard>
                  <MutedInlineParagraph>
                    <Trans id="uv692r" />
                  </MutedInlineParagraph>
                  <StrongParagraph>
                    {formatTokenCount(tokenUsage.totalReasoningTokens)}
                  </StrongParagraph>
                </InfoCard>
              ) : null}
              <InfoCard>
                <MutedInlineParagraph>
                  <Trans id="ytTeWV" />
                </MutedInlineParagraph>
                <StrongParagraph>
                  {formatBytes(JSON.stringify(response || {}).length)}
                </StrongParagraph>
              </InfoCard>
              {showCostEstimation && tokenUsage.totalCostUSD > 0 ? (
                <InfoCard>
                  <MutedInlineParagraph>
                    <Trans id="OPndva" />
                  </MutedInlineParagraph>
                  <div
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "8MKAc9",
                    })}
                    className="flex items-center gap-1 w-fit cursor-default font-semibold text-base"
                  >
                    <span className="text-slate-900 dark:text-white">{`$${(tokenUsage.totalCostUSD || 0).toFixed(4).toLocaleString()}`}</span>
                    <AlertCircleIcon className="sm:inline-block hidden w-4 h-4 shrink-0 text-slate-500 dark:text-slate-400" />
                  </div>
                </InfoCard>
              ) : null}
            </div>
          </div>
        </div>
      </Stack4>
    </AppDialog>
  );
}
