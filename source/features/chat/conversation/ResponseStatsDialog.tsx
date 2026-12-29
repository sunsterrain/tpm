import { EstimatedCostPanel } from "./EstimatedCostPanel.tsx";
import { formatTokenCount } from "../generation/formatTokenCount.ts";
import { formatBytes } from "../../../shared/utils/text.ts";
import { AppDialog } from "../../../shared/ui/Dialog.tsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";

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
    ? i18n._("Finalized response")
    : modelInfo?.title || response?.model;
  return (
    <AppDialog
      data-element-id="multi-response-stats-dialog"
      open={open}
      setOpen={setOpen}
      size="xl"
      position="top"
    >
      <div className="space-y-4">
        <h1 className="text-xl font-bold">{title}</h1>
        <div className="flex flex-col items-start justify-center gap-8">
          <div className="flex flex-col gap-2">
            {createdAt ? (
              <div className="flex items-center text-slate-500 dark:text-slate-400 gap-2">
                <span>
                  <Trans id="Created at" />:
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {new Date(createdAt).toLocaleString()}
                </span>
              </div>
            ) : null}
            {messageCreatedAt ? (
              <div className="flex items-center text-slate-500 dark:text-slate-400 gap-2">
                <span className="min-w-[71px]">
                  <Trans id="Last used" />:
                </span>
                <span className="font-medium text-slate-900 dark:text-white">
                  {new Date(messageCreatedAt).toLocaleString()}
                </span>
              </div>
            ) : null}
          </div>
          <div className="w-full space-y-2">
            <h2 className="tracking-tight font-medium">
              <Trans id="Statistics" />
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-2">
              <StatPanel title={<Trans id="Total messages" />}>
                {messages.filter((message: Message) => message && message.role !== "system").length}
              </StatPanel>
              <StatPanel title={<Trans id="Total tokens spent" />}>
                {formatTokenCount(tokenUsage.totalTokens)}{" "}
                <span className="text-xs font-normal text-slate-500 dark:text-slate-400">
                  <Trans id="(estimated)" />
                </span>
              </StatPanel>
              <StatPanel title={<Trans id="Total tokens cached" />}>
                {formatTokenCount(tokenUsage.totalCachedTokens)}
              </StatPanel>
              {tokenUsage.totalReasoningTokens ? (
                <StatPanel title={<Trans id="Reasoning tokens" />}>
                  {formatTokenCount(tokenUsage.totalReasoningTokens)}
                </StatPanel>
              ) : null}
              <StatPanel title={<Trans id="Estimated size" />}>
                {formatBytes(JSON.stringify(response || {}).length)}
              </StatPanel>
              {showCostEstimation && tokenUsage.totalCostUSD > 0 ? (
                <EstimatedCostPanel totalCostUSD={tokenUsage.totalCostUSD} />
              ) : null}
            </div>
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
