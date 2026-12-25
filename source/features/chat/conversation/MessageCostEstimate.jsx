import { useDebouncedValue } from "../../../shared/hooks/InteractionHooks.js";
import { useMemo } from "react";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.js";
import { estimatePromptCostUSD } from "../../models/modelPricing.js";
import { Paragraph } from "../../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { useShowNextMessageContentTokens } from "../chatPreferences.js";
import { joinClassNames } from "../../../shared/utils/joinClassNames.js";

export const MessageCostEstimate = ({
  content,
  className,
  model,
  showEstimatedCost,
  modelInfo,
}) => {
  const [showNextMessageContentTokens, setShowNextMessageContentTokens] =
    useShowNextMessageContentTokens(false);
  const debouncedValue = useDebouncedValue(content, 300);
  const estimatedTokens = useMemo(
    () =>
      showNextMessageContentTokens
        ? estimateTokenCountMemoized(debouncedValue)
        : 0,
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
      <Paragraph
        tone="captionGray"
        scale="xs"
        className={joinClassNames(className)}
      >
        <Trans
          id="lo2Y4Y"
          /* ~{estimatedTokens} tokens */ values={{
            estimatedTokens,
          }}
        />{" "}
        {estimatedCost ? <span>(${estimatedCost})</span> : null}
      </Paragraph>
    );
  }
  return null;
};
