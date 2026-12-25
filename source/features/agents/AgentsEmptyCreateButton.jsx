import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { emptyCreateButtonOptions } from "./AgentsPageElements.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Text } from "../../shared/ui/Text.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../../shared/ui/ResponsiveGrid.jsx";
import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.jsx";
import { EmptyStateSampleCard } from "../../shared/ui/layout/EmptyStateSampleCard.jsx";
import {
  CreateYourFirstAiAgentSection,
  NoAgentsYetSection,
} from "./AgentsEmptyCreateButtonElements.jsx";

export function AgentsEmptyCreateButton({ canAddNew, onCreateClick }) {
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
          <CreateYourFirstAiAgentSection>
            <ThemedButton
              data-element-id="agents-empty-create-button"
              onClick={onCreateClick}
              size="lg"
            >
              <Trans id="LBTNP2" /* Create your first AI agent */ />
            </ThemedButton>
          </CreateYourFirstAiAgentSection>
        ) : null}
        <ResponsiveGrid
          columns={{
            base: 1,
            sm: 2,
          }}
          gap={2}
          mt="20"
        >
          {emptyCreateButtonOptions.map((emptyCreateButtonOption, index) => (
            <EmptyStateSampleCard key={index}>
              <CenteredRow
                rounded="lg"
                shrinkNone
                className={`w-7 h-7 bg-gradient-to-br ${emptyCreateButtonOption.gradient} `}
              >
                <emptyCreateButtonOption.icon className="w-3.5 h-3.5 text-white" />
              </CenteredRow>
              <Text weight="medium" tone="grayBody" scale="sm">
                {emptyCreateButtonOption.label}
              </Text>
            </EmptyStateSampleCard>
          ))}
        </ResponsiveGrid>
      </NoAgentsYetSection>
    </CenteredRow>
  );
}
