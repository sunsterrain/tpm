import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.ts";
import { useMemo } from "react";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.ts";
import { estimatePromptCostUSD } from "../../models/modelPricing.ts";

import { Trans } from "@lingui/react";
import { useShowNextMessageContentTokens } from "../chatPreferences.ts";
import type { Model } from "../../../shared/types";

interface MessageCostEstimateProps {
  content: any;
  className?: string;
  model: string;
  showEstimatedCost: boolean;
  modelInfo: Model;
}

export const MessageCostEstimate = ({
  content,
  className,
  model,
  showEstimatedCost,
  modelInfo,
}: MessageCostEstimateProps) => {
  const [showNextMessageContentTokens, setShowNextMessageContentTokens] =
    useShowNextMessageContentTokens(false);
  const debouncedValue = useDebouncedValue(content, 300);
  const estimatedTokens = useMemo(
    () => (showNextMessageContentTokens ? estimateTokenCountMemoized(debouncedValue) : 0),
    [debouncedValue, showNextMessageContentTokens],
  );
  const estimatedCost = useMemo(
    () =>
      estimatedTokens && model && showEstimatedCost
        ? estimatePromptCostUSD(estimatedTokens, model, modelInfo)
        : 0,
    [estimatedTokens, model, showEstimatedCost, modelInfo],
  );
  if (showNextMessageContentTokens) {
    return (
      <p className={`text-gray-500 text-xs ${className ?? ""}`}>
        <Trans
          id="{estimatedTokens, plural, one {~# token} other {~# tokens}}"
          values={{
            estimatedTokens,
          }}
        />{" "}
        {estimatedCost ? <span>(${estimatedCost})</span> : null}
      </p>
    );
  }
  return null;
};
