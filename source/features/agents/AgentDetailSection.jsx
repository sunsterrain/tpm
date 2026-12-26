import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { CollapsibleSectionSummary } from "./ui/CollapsibleSectionSummary.jsx";
import { ExampleDivider, ExamplesChevron } from "./TrainingExamplesElements.jsx";

/** One section of the agent details that folds open and shut. */
export function AgentDetailSection({ title, children }) {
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
