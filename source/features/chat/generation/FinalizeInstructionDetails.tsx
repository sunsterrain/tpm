import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ThinkingSummary } from "../ui/ThinkingSummary.tsx";
import {
  FinalizeChevron,
  FinalizeInstructionDetailsFrame,
  FinalizePromptText,
} from "./FinalizeInstructionDetailsElements.tsx";

export function FinalizeInstructionDetails({ prompt }: { prompt: string | undefined }) {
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
