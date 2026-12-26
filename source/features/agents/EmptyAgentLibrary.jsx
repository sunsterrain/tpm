import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { emptyLibraryHighlights } from "./AgentsPageElements.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.jsx";
import { EmptyAgentLibraryFrame, NoAgentsYetSection } from "./EmptyAgentLibraryElements.jsx";

export function EmptyAgentLibrary({ canAddNew, onCreateClick }) {
  return (
    <CenteredRow>
      <NoAgentsYetSection>
        <Stack textAlign="center" mb="6">
          <EmptyStateHeading>
            <Trans id="fdrxqc" /* No agents yet */ />
          </EmptyStateHeading>
          <Paragraph tone="grayMuted" scale="sm">
            <Trans
              id="Ke-qqv" /* Create your first AI agent for specialized tasks and customizations */
            />
          </Paragraph>
        </Stack>
        {canAddNew ? (
          <EmptyAgentLibraryFrame>
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="LBTNP2" /* Create your first AI agent */ />
            </ThemedButton>
          </EmptyAgentLibraryFrame>
        ) : null}
        <EmptyLibraryHighlights highlights={emptyLibraryHighlights} />
      </NoAgentsYetSection>
    </CenteredRow>
  );
}
