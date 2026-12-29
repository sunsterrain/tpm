import { AgentTrainingFiles } from "./AgentTrainingFiles.tsx";
import { AgentTrainingDataAccess } from "./AgentTrainingDataAccess.tsx";
import { AgentTrainingExamples } from "./AgentTrainingExamples.tsx";

import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { DynamicContextEndpointEditor } from "../DynamicContextEndpointEditor.tsx";

import { v4 as uuidv4 } from "uuid";

import { Trans } from "@lingui/react";

import { AmberNotice } from "../../../shared/ui/common/AmberNotice.tsx";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";

import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";
import type {
  ContentPart,
  DynamicContextEndpoint,
  Message,
  Translate,
} from "../../../shared/types";
import type { Dispatch, KeyboardEvent, ReactElement, ReactNode, SetStateAction } from "react";

function getTrainingDataAccessLabel(trainingDataAcessibility: string | undefined, _: Translate) {
  if (trainingDataAcessibility === "NONE")
    return _({
      id: "No access",
    });
  if (trainingDataAcessibility === "WITH_TAGS")
    return _({
      id: "Access with tags",
    });
  if (trainingDataAcessibility === "ALL" || trainingDataAcessibility === undefined)
    return _({
      id: "Access all data",
    });
  return "?";
}

interface AgentMemoryProps {
  showMemorySection: boolean;
  agentEditorRenderers: (
    value:
      | { sectionCode: string; title: string; indicator: () => void; children: ReactElement }
      | ReactNode,
  ) => any;
  translate: Translate;
  memoryEnabled: boolean;
  renderBadgeLabel: (label: string | number | null) => ReactNode;
  setMemoryEnabled: Dispatch<SetStateAction<boolean>>;
  showMemoryDisabledWarning: boolean;
  hasModelSection: (() => any) | null | undefined;
  trainingFiles: ContentPart[];
  showOrgUserVisibilityLabel: boolean;
  defaultModel: string | null;
  isEnforceDefaultModel: boolean;
  shouldSyncTrainingFiles: boolean;
  amount: number;
  setTrainingFiles: Dispatch<SetStateAction<ContentPart[]>>;
  knowledgeBaseTags: any;
  showKnowledgeBaseSection: boolean;
  trainingDataAcessibility: string | undefined;
  setTrainingDataAcessibility: Dispatch<SetStateAction<string | undefined>>;
  setTags: (next: any) => void;
  tags: { id: string; name: string }[];
  showDynamicContextSection: boolean;
  dynamicContextEndpoints: DynamicContextEndpoint[];
  setDynamicContextEndpoints: Dispatch<SetStateAction<DynamicContextEndpoint[]>>;
  isUpdating: boolean;
  isOrgAdmin: boolean;
  trainingExamples: Partial<Message>[];
  setTrainingExamples: Dispatch<SetStateAction<Partial<Message>[]>>;
  isGeneratingFields: boolean;
  handleTextAreaFieldKeyDown: (event: KeyboardEvent<any>) => void;
}

export function AgentMemory({
  showMemorySection,
  agentEditorRenderers,
  translate,
  memoryEnabled,
  renderBadgeLabel,
  setMemoryEnabled,
  showMemoryDisabledWarning,
  hasModelSection,
  trainingFiles,
  showOrgUserVisibilityLabel,
  defaultModel,
  isEnforceDefaultModel,
  shouldSyncTrainingFiles,
  amount,
  setTrainingFiles,
  knowledgeBaseTags,
  showKnowledgeBaseSection,
  trainingDataAcessibility,
  setTrainingDataAcessibility,
  setTags,
  tags,
  showDynamicContextSection,
  dynamicContextEndpoints,
  setDynamicContextEndpoints,
  isUpdating,
  isOrgAdmin,
  trainingExamples,
  setTrainingExamples,
  isGeneratingFields,
  handleTextAreaFieldKeyDown,
}: AgentMemoryProps) {
  return (
    <div className="flex flex-col gap-1">
      <FormGroupCaption>
        <Trans id="Knowledge" />
      </FormGroupCaption>
      {showMemorySection
        ? agentEditorRenderers({
            sectionCode: "memory",
            title: translate("Memory"),
            indicator: () => {
              if (memoryEnabled) return renderBadgeLabel(translate("On"));
            },
            children: (
              <div className="space-y-3">
                <LabeledToggleSwitch
                  data-element-id="agents-editor-memory-checkbox"
                  className="text-gray-200"
                  label={translate("Use memory for this agent")}
                  description={translate("Allow this agent to use its own private memories.")}
                  enabled={memoryEnabled}
                  setEnabled={setMemoryEnabled}
                />
                {showMemoryDisabledWarning ? (
                  <AmberNotice>
                    <Trans id="Agent scoped memory is not enabled. Go to Memory > Settings and enable it to use this feature." />
                  </AmberNotice>
                ) : null}
              </div>
            ),
          })
        : null}
      {hasModelSection
        ? agentEditorRenderers({
            sectionCode: "training-files",
            title: translate("Training files"),
            indicator: () => {
              if (trainingFiles?.length > 0) return renderBadgeLabel(trainingFiles.length);
            },
            children: (
              <AgentTrainingFiles
                showOrgUserVisibilityLabel={showOrgUserVisibilityLabel}
                defaultModel={defaultModel}
                isEnforceDefaultModel={isEnforceDefaultModel}
                shouldSyncTrainingFiles={shouldSyncTrainingFiles}
                trainingFiles={trainingFiles}
                amount={amount}
                translate={translate}
                setTrainingFiles={setTrainingFiles}
              />
            ),
          })
        : null}
      {knowledgeBaseTags && showKnowledgeBaseSection
        ? agentEditorRenderers({
            sectionCode: "knowledge-base-access",
            title: translate("Knowledge base access"),
            indicator: () =>
              renderBadgeLabel(getTrainingDataAccessLabel(trainingDataAcessibility, translate)),
            children: (
              <AgentTrainingDataAccess
                trainingDataAcessibility={trainingDataAcessibility}
                setTrainingDataAcessibility={setTrainingDataAcessibility}
                setTags={setTags}
                tags={tags}
                knowledgeBaseTags={knowledgeBaseTags}
                translate={translate}
              />
            ),
          })
        : null}
      {showDynamicContextSection
        ? agentEditorRenderers({
            sectionCode: "dynamic-context",
            title: translate("Dynamic context"),
            indicator: () => {
              if (dynamicContextEndpoints?.length > 0)
                return renderBadgeLabel(dynamicContextEndpoints.length);
            },
            children: (
              <>
                <div>
                  {showOrgUserVisibilityLabel ? (
                    <div className="text-xs text-orange-500">
                      <Trans id="Your users will not see the endpoints and the content of the Dynamic Context." />
                    </div>
                  ) : null}
                </div>
                <DynamicContextEndpointEditor
                  dynamicContextEndpoints={dynamicContextEndpoints}
                  setDynamicContextEndpoints={setDynamicContextEndpoints}
                  isUpdating={isUpdating}
                  isOrgAdmin={isOrgAdmin}
                />
              </>
            ),
          })
        : null}
      {agentEditorRenderers({
        sectionCode: "few-shot-prompting",
        title: translate("Few-shot prompting"),
        indicator: () => {
          if (trainingExamples?.length > 0) return renderBadgeLabel(trainingExamples.length);
        },
        children: (
          <>
            <div className="text-xs text-gray-500">
              <Trans id="Few-shot prompting is a technique to help the AI agent learn how to respond to users in a specific way by providing demonstrations in the prompt to steer the model toward better performance. The prompts will be automatically inserted at the beginning of every conversation, right after the system instructions (but not included in the system instruction). This is useful when you want the AI to always respond in a very specific format." />
              {showOrgUserVisibilityLabel ? (
                <div className="text-xs text-orange-500">
                  <Trans id="Your users will not see these prompts" />
                </div>
              ) : null}
            </div>
            {trainingExamples.length > 0 ? (
              <AgentTrainingExamples
                trainingExamples={trainingExamples}
                setTrainingExamples={setTrainingExamples}
                isGeneratingFields={isGeneratingFields}
                isUpdating={isUpdating}
                translate={translate}
                handleTextAreaFieldKeyDown={handleTextAreaFieldKeyDown}
              />
            ) : null}
            <div>
              <LinkButton
                icon={<PlusSolidIcon className="w-4 h-4" />}
                data-element-id="ai-characters-add-training-examples"
                onClick={() => {
                  setTrainingExamples((previousTrainingExamples) => [
                    ...previousTrainingExamples,
                    {
                      id: uuidv4(),
                      userText: "",
                      assistantText: "",
                    },
                  ]);
                }}
                className="font-semibold flex items-center justify-center gap-1"
              >
                <Trans id="Add New Prompt" />
              </LinkButton>
            </div>
          </>
        ),
      })}
    </div>
  );
}
