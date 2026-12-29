import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { emptyLibraryHighlights } from "./AgentsPageElements.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { MouseEvent } from "react";

function NoAgentsYetSection(props: StackProps) {
  return <Stack fullWidth maxWidth="lg" mx="auto" px="4" {...props} />;
}

function EmptyAgentLibraryFrame(props: StackProps) {
  return <Stack hidden className="sm:flex" justify="center" mt="10" mb="20" {...props} />;
}

interface EmptyAgentLibraryProps {
  canAddNew: boolean;
  onCreateClick: (event: MouseEvent<any>) => void;
}

export function EmptyAgentLibrary({ canAddNew, onCreateClick }: EmptyAgentLibraryProps) {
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
