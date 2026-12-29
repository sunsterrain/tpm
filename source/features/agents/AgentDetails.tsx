import type { Model, Agent } from "../../shared/types";
import { NoneText } from "./ui/NoneText.tsx";
import { SpacedDisclosure } from "../../shared/ui/common/SpacedDisclosure.tsx";

import { CollapsibleSectionSummary } from "./ui/CollapsibleSectionSummary.tsx";
import { ChevronRightFlatIcon } from "../../shared/icons/libraryIcons.ts";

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

import { BorderedCard } from "./ui/BorderedCard.tsx";
import { LabeledText } from "./ui/LabeledText.tsx";
import { AgentProfileDetails } from "./AgentProfileDetails.tsx";
import { AgentModelDetails } from "./AgentModelDetails.tsx";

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
      <div className="bg-gray-200 dark:bg-gray-700 my-4 h-px first:hidden" />
      <SpacedDisclosure open={true}>
        <CollapsibleSectionSummary className="text-lg">
          <ExamplesChevron />
          <span>{title}</span>
        </CollapsibleSectionSummary>
        <div className="ps-7 pe-2">{children}</div>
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
  const { _: translate } = useLingui();
  if (!character) return null;
  return (
    <div>
      <AgentDetailSection title={translate("General Information")}>
        <AgentProfileDetails character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={translate("System instruction")}>
        <div className="flex flex-col pb-5 gap-5">
          <LabeledText label={<Trans id="Content:" />}>
            {character?.instruction || <NoneText />}
          </LabeledText>
          <LabeledText label={<Trans id="Override system instructions:" />}>
            {character?.overrideSystemInstruction ? <Trans id="Yes" /> : <Trans id="No" />}
          </LabeledText>
        </div>
      </AgentDetailSection>
      <AgentDetailSection title={translate("Model & parameters")}>
        <AgentModelDetails character={character} allModels={allModels} translate={translate} />
      </AgentDetailSection>
      <AgentDetailSection title={translate("Plugins")}>
        <AssignedPluginList character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={translate("Text-to-speech")}>
        <div className="flex flex-col pb-5 gap-5">
          <div>
            <label className="text-base font-semibold">
              <Trans id="Speech API:" />
            </label>
            {character?.isEnforceSpeechSettings ? (
              <SpeechSourceName character={character} />
            ) : (
              <NoneText as="div" />
            )}
          </div>
        </div>
      </AgentDetailSection>
      <AgentDetailSection title={translate("Training files")}>
        <div className="flex flex-wrap pb-5 gap-2">
          {character?.trainingFiles?.length ? (
            character?.trainingFiles.map((attachmentFile) => (
              <AttachmentAndImageViewer attachmentFile={attachmentFile} key={attachmentFile.id} />
            ))
          ) : (
            <NoneText as="div" />
          )}
        </div>
      </AgentDetailSection>
      {showKnowledgeBaseSection ? (
        <AgentDetailSection title={translate("Knowledge base access")}>
          <AgentKnowledgeScope character={character} />
        </AgentDetailSection>
      ) : null}
      <AgentDetailSection title={translate("Dynamic context")}>
        <div className="flex flex-col pb-5 gap-5">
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
        </div>
      </AgentDetailSection>
      <AgentDetailSection title={translate("Few-shot prompting")}>
        <TrainingExampleDetails character={character} />
      </AgentDetailSection>
      <AgentDetailSection title={translate("Welcome message")}>
        <div className="flex flex-col pb-5 gap-5">
          {character.welcomeMessage ? (
            <div className="space-y-4">
              <BorderedCard>
                <p className="mt-1">{character.welcomeMessage}</p>
              </BorderedCard>
            </div>
          ) : (
            <NoneText as="div" />
          )}
        </div>
      </AgentDetailSection>
      <AgentDetailSection title={translate("Conversation starters")}>
        <ConversationStarterList character={character} />
      </AgentDetailSection>
      {showUsageLimitsSection ? (
        <AgentDetailSection title={translate("Usage limits")}>
          <AppliedLimitList
            limitRows={describeAppliedLimits({ character, limitGroups, orgUserGroups, translate })}
          />
        </AgentDetailSection>
      ) : null}
    </div>
  );
}
