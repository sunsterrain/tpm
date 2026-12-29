import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CollapsibleSectionSummary } from "./ui/CollapsibleSectionSummary.tsx";
import { ExampleDivider, ExamplesChevron } from "./TrainingExamplesElements.tsx";
import type { ReactNode } from "react";

/** One section of the agent details that folds open and shut. */
export function AgentDetailSection({ title, children }: { title: string; children: ReactNode }) {
  return (
    <>
      <ExampleDivider />
      <SpacedDisclosure open={true}>
        <CollapsibleSectionSummary scale="lg">
          <ExamplesChevron />
          <span>{title}</span>
        </CollapsibleSectionSummary>
        <Box ps="7" pe="2">
          {children}
        </Box>
      </SpacedDisclosure>
    </>
  );
}
