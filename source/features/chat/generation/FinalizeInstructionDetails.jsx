import { Text } from "../../../shared/ui/Text.jsx";
import { Trans } from "@lingui/react";
import { ThinkingSummary } from "../ui/ThinkingSummary.jsx";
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
          <Text underlineOnHover>
            <Trans id="Ha21G-" /* Finalize instruction */ />
          </Text>
          <FinalizeChevron />
        </ThinkingSummary>
        <FinalizePromptText>{prompt}</FinalizePromptText>
      </FinalizeInstructionDetailsFrame>
    );
  }
  return null;
}
