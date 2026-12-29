import { Text } from "../../../shared/ui/Text.tsx";
import { Trans } from "@lingui/react";
import { ThinkingSummary } from "../ui/ThinkingSummary.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

function FinalizeInstructionDetailsFrame(props: ComponentProps<"details">) {
  return <details className="group no-marker mb-4 text-sm ms-2" {...props} />;
}

function FinalizeChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0"
      {...props}
    />
  );
}

function FinalizePromptText(props: StackProps) {
  return (
    <Box tone="bodyLight" mt="2" ps="4" wrapText="keepLoose" sideLine="startThick" {...props} />
  );
}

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
