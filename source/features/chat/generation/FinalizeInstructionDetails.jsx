import { Trans } from "@lingui/react";
import { ThinkingSummary } from "../../../shared/ui/text/ThinkingSummary.jsx";
import {
  FinalizeChevron,
  FinalizeInstructionDetailsFrame,
  FinalizePromptText,
} from "./FinalizeInstructionDetailsElements.jsx";

export function FinalizeInstructionDetails({ prompt }) {
  if (prompt) {
    return (
      <FinalizeInstructionDetailsFrame>
        <ThinkingSummary>
          <span className="hover:underline">
            <Trans id="Ha21G-" /* Finalize instruction */ />
          </span>
          <FinalizeChevron />
        </ThinkingSummary>
        <FinalizePromptText>{prompt}</FinalizePromptText>
      </FinalizeInstructionDetailsFrame>
    );
  }
  return null;
}
