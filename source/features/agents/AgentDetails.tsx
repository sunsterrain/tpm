import type { Model } from "../../shared/types";
import { NoneText } from "./ui/NoneText.tsx";
import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { CollapsibleSectionSummary } from "./ui/CollapsibleSectionSummary.tsx";
import { ChevronRightFlatIcon } from "../../shared/icons/libraryIcons.ts";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";
import { SpeechSourceName } from "./SpeechSourceName.tsx";
import { AssignedPluginList } from "./AssignedPluginList.tsx";
import { AgentKnowledgeScope } from "./AgentKnowledgeScope.tsx";
import { TrainingExampleDetails } from "./TrainingExampleDetails.tsx";
import { ConversationStarterList } from "./ConversationStarterList.tsx";
import { AppliedLimitList } from "./AppliedLimitList.tsx";
import { describeAppliedLimits } from "./describeAppliedLimits.ts";
import { DynamicContextEndpointEditor } from "./DynamicContextEndpointEditor.tsx";
import { AttachmentAndImageViewer } from "../attachments/AttachmentAndImageViewer.tsx";
import { MODEL_CATALOG } from "../providers/providerCatalogConstants.ts";
import { useLingui, Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { WrappingRow } from "../../shared/ui/WrappingRow.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { BorderedCard } from "./ui/BorderedCard.tsx";
import { LabeledText } from "./ui/LabeledText.tsx";
import { AgentProfileDetails } from "./AgentProfileDetails.tsx";
import { AgentModelDetails } from "./AgentModelDetails.tsx";
import type { Agent } from "../../shared/types";

function ExampleDivider(props: StackProps) {
  return <Box fill="gray" my="4" className="h-px first:hidden" {...props} />;
}

function ExamplesChevron(props: {}) {
  return (
    <ChevronRightFlatIcon
      className="h-4 w-4 text-gray-700 dark:text-gray-200 transition-all group-open:rotate-90 rtl:-scale-x-100 rtl:group-open:-rotate-90"
      {...props}
    />
  );
}

/** One section of the agent details that folds open and shut. */
function AgentDetailSection({ title, children }: { title: string; children: ReactNode }) {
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

interface AgentDetailsProps {
  character: Agent;
  showKnowledgeBaseSection: boolean;
  showUsageLimitsSection?: boolean;
  limitGroups?: any[];
  orgUserGroups?: any[];
  allModels?: Model[];
}

export function AgentDetails({
  character,
  showKnowledgeBaseSection,
  showUsageLimitsSection,
  limitGroups,
  orgUserGroups,
  allModels = MODEL_CATALOG,
}: AgentDetailsProps) {
  const { _ } = useLingui();
  if (!character) return null;
  return (
    <div>
      <AgentDetailSection title={_({ id: "Mc4C-Q" /* General Information */ })}>
        <AgentProfileDetails character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "WUMeSt" /* System instruction */ })}>
        <Column pb="5" gap="5">
          <LabeledText label={<Trans id="7RHUPf" /* Content: */ />}>
            {character?.instruction || <NoneText />}
          </LabeledText>
          <LabeledText label={<Trans id="6lc3sN" /* Override system instructions: */ />}>
            {character?.overrideSystemInstruction ? (
              <Trans id="l75CjT" /* Yes */ />
            ) : (
              <Trans id="1UzENP" /* No */ />
            )}
          </LabeledText>
        </Column>
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "2_J7Pw" /* Model & parameters */ })}>
        <AgentModelDetails character={character} allModels={allModels} _={_} />
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "ohUJJM" /* Plugins */ })}>
        <AssignedPluginList character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "TTBVi5" /* Text-to-speech */ })}>
        <Column pb="5" gap="5">
          <div>
            <FieldLabel scale="base" weight="semibold">
              <Trans id="GPIMoy" /* Speech API: */ />
            </FieldLabel>
            {character?.isEnforceSpeechSettings ? (
              <SpeechSourceName character={character} />
            ) : (
              <NoneText as="div" />
            )}
          </div>
        </Column>
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "cy9hKy" /* Training files */ })}>
        <WrappingRow pb="5" gap="2">
          {character?.trainingFiles?.length ? (
            character?.trainingFiles.map((attachmentFile) => (
              <AttachmentAndImageViewer attachmentFile={attachmentFile} key={attachmentFile.id} />
            ))
          ) : (
            <NoneText as="div" />
          )}
        </WrappingRow>
      </AgentDetailSection>
      {showKnowledgeBaseSection ? (
        <AgentDetailSection title={_({ id: "P0InwF" /* Knowledge base access */ })}>
          <AgentKnowledgeScope character={character} />
        </AgentDetailSection>
      ) : null}
      <AgentDetailSection title={_({ id: "tonI3H" /* Dynamic context */ })}>
        <Column pb="5" gap="5">
          {character?.dynamicContextEndpoints?.length ? (
            <div>
              <DynamicContextEndpointEditor
                dynamicContextEndpoints={character?.dynamicContextEndpoints || []}
                readOnly={true}
              />
            </div>
          ) : (
            <NoneText as="div" />
          )}
        </Column>
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "ZFQJCK" /* Few-shot prompting */ })}>
        <TrainingExampleDetails character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "_IAPcI" /* Welcome message */ })}>
        <Column pb="5" gap="5">
          {character.welcomeMessage ? (
            <Stack space="4">
              <BorderedCard>
                <Paragraph mt="1">{character.welcomeMessage}</Paragraph>
              </BorderedCard>
            </Stack>
          ) : (
            <NoneText as="div" />
          )}
        </Column>
      </AgentDetailSection>
      <AgentDetailSection title={_({ id: "sogJwa" /* Conversation starters */ })}>
        <ConversationStarterList character={character} />
      </AgentDetailSection>
      {showUsageLimitsSection ? (
        <AgentDetailSection title={_({ id: "uFPO5Q" /* Usage limits */ })}>
          <AppliedLimitList
            limitRows={describeAppliedLimits({ character, limitGroups, orgUserGroups, _ })}
          />
        </AgentDetailSection>
      ) : null}
    </div>
  );
}
