import { Box } from "../../../shared/ui/Box.tsx";
import { ChevronDownIcon } from "../../../shared/icons/ChevronDownIcon.tsx";
import type { StackProps } from "../../../shared/ui/Stack.tsx";
import type { ComponentProps } from "react";

export function FinalizeInstructionDetailsFrame(props: ComponentProps<"details">) {
  return <details className="group no-marker mb-4 text-sm ms-2" {...props} />;
}

export function FinalizeChevron(props: ComponentProps<typeof ChevronDownIcon>) {
  return (
    <ChevronDownIcon
      className="h-4 w-4 -rotate-90 transition-transform group-open:rotate-0"
      {...props}
    />
  );
}

export function FinalizePromptText(props: StackProps) {
  return (
    <Box tone="bodyLight" mt="2" ps="4" wrapText="keepLoose" sideLine="startThick" {...props} />
  );
}
