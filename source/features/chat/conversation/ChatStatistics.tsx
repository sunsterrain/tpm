import { AlertCircleIcon } from "../../../shared/icons/AlertCircleIcon.tsx";
import { tooltip } from "../../../shared/ui/tooltip.ts";
import { EstimatedCostPanel } from "./EstimatedCostPanel.tsx";

import { Trans } from "@lingui/react";

import { StatPanel } from "../ui/StatPanel.tsx";

import { Panel } from "../ui/Panel.tsx";
import { StatLabel } from "../../../shared/ui/text/StatLabel.tsx";

import { i18n as CoreI18n } from "@lingui/core";
import { HintIcon } from "../ui/HintIcon.tsx";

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
    <div className="w-full space-y-2">
      <h2 className="tracking-tight font-medium">
        <Trans id="Statistics" />
      </h2>
      <div className="grid grid-cols-2 gap-2">
        <StatPanel title={<Trans id="Total messages" />}>
          {(allMessages || []).filter((item) => item.role !== "system").length}
        </StatPanel>
        <StatPanel title={<Trans id="Total tokens spent" />}>
          {getLocaleString(totalTokens)}{" "}
          <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
            <Trans id="(estimated)" />
          </span>
        </StatPanel>
        <Panel className="flex flex-col gap-2">
          <StatLabel>
            <Trans id="Total tokens cached" />
          </StatLabel>
          {estimatedCost?.totalCachedTokens ? (
            <p className="text-slate-900 dark:text-white font-semibold text-base">
              {getLocaleString(estimatedCost?.totalCachedTokens)}
            </p>
          ) : modelInfo!.promptCachingSupported ? (
            promptCachingEnabled ? (
              <div
                {...tooltip(
                  CoreI18n._(
                    "Caching is supported but not yet activated for this chat. Some models requires a minimum number of tokens to be used before caching is activated.",
                  ),
                )}
                className="flex items-center w-fit cursor-default justify-start gap-1 text-slate-500 dark:text-slate-400"
              >
                <Trans id="Inactive" />
                <HintIcon />
              </div>
            ) : (
              <div
                {...tooltip(CoreI18n._("Caching not enabled for this chat."))}
                className="flex items-center w-fit cursor-default font-semibold text-base justify-start gap-1 text-slate-500 dark:text-slate-400"
              >
                0
                <HintIcon />
              </div>
            )
          ) : (
            <div
              {...tooltip(CoreI18n._("Model does not support prompt caching."))}
              className="flex items-center w-fit cursor-default font-semibold text-base justify-start gap-1 text-slate-500 dark:text-slate-400"
            >
              0
              <AlertCircleIcon className="sm:inline-block hidden w-3.5 h-3.5 shrink-0" />
            </div>
          )}
        </Panel>
        {estimatedCost?.totalReasoningTokens ? (
          <StatPanel title={<Trans id="Reasoning tokens" />}>
            {getLocaleString(estimatedCost?.totalReasoningTokens)}
          </StatPanel>
        ) : null}
        {isTemporaryChat ? null : (
          <Panel className="flex flex-col gap-2">
            <StatLabel>
              <Trans id="Estimated size" />
            </StatLabel>
            <div className="text-slate-900 dark:text-white text-base font-semibold">
              {count ? formatBytes(count) : 0}
            </div>
          </Panel>
        )}
        {showCostEstimation && estimatedCost?.totalCostUSD > 0 ? (
          <EstimatedCostPanel totalCostUSD={estimatedCost.totalCostUSD} />
        ) : null}
      </div>
    </div>
  );
}
