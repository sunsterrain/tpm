import { useDebouncedValue } from "../../ui/InteractionHooks.jsx";
import * as React from "react";
import { estimateTokenCountMemoized } from "../../attachments/TextRangeExtractor.jsx";
import { estimatePromptCostUSD, joinClassNames } from "../../ChatUtilities.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { useShowNextMessageContentTokens } from "../../ChatPage.jsx";
export let ContentModelView = ({
  content,
  className,
  model,
  showEstimatedCost,
  modelInfo,
}) => {
  let [showNextMessageContentTokens, setShowNextMessageContentTokens] =
      useShowNextMessageContentTokens(false),
    debouncedValue = useDebouncedValue(content, 300),
    value = React.useMemo(
      () =>
        showNextMessageContentTokens
          ? estimateTokenCountMemoized(debouncedValue)
          : 0,
      [debouncedValue, showNextMessageContentTokens],
    ),
    value2 = React.useMemo(
      () =>
        value && model && showEstimatedCost
          ? estimatePromptCostUSD(value, model, modelInfo)
          : 0,
      [value, model, showEstimatedCost, modelInfo],
    );
  return showNextMessageContentTokens ? (
    <Paragraph
      tone="captionGray"
      scale="xs"
      className={joinClassNames(className)}
    >
      <Trans
        id="lo2Y4Y"
        values={{
          estimatedTokens: value,
        }}
      />{" "}
      {value2 ? <span>(${value2})</span> : null}
    </Paragraph>
  ) : null;
};
