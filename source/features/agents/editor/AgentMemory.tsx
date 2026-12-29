import { AgentTrainingFiles } from "./AgentTrainingFiles.tsx";
import { AgentTrainingDataAccess } from "./AgentTrainingDataAccess.tsx";
import { AgentTrainingExamples } from "./AgentTrainingExamples.tsx";
import { Text } from "../../../shared/ui/Text.tsx";

import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { PlusSolidIcon } from "../../../shared/icons/libraryIcons.ts";
import { DynamicContextEndpointEditor } from "../DynamicContextEndpointEditor.tsx";

import { v4 as uuidv4 } from "uuid";

import { Trans } from "@lingui/react";

import { Stack } from "../../../shared/ui/Stack.tsx";
import { Column } from "../../../shared/ui/Column.tsx";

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
      id: "oPoLg-" /* No access */,
    });
  if (trainingDataAcessibility === "WITH_TAGS")
    return _({
      id: "7M6lLY" /* Access with tags */,
    });
  if (trainingDataAcessibility === "ALL" || trainingDataAcessibility === undefined)
    return _({
      id: "y24CQi" /* Access all data */,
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
  _: Translate;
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
  addTrainingFiles: (items: ContentPart[]) => void;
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
  _,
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
  addTrainingFiles,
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
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="Ev5qq2" /* Knowledge */ />
      </FormGroupCaption>
      {showMemorySection
        ? agentEditorRenderers({
            sectionCode: "memory",
            title: _({
              id: "v8o-Rn" /* Memory */,
            }),
            indicator: () => {
              if (memoryEnabled)
                return renderBadgeLabel(
                  _({
                    id: "Z5HWHd" /* On */,
                  }),
                );
            },
            children: (
              <Stack space="3">
                <LabeledToggleSwitch
                  data-element-id="agents-editor-memory-checkbox"
                  className="text-gray-200"
                  label={_({
                    id: "E-mN6o" /* Use memory for this agent */,
                  })}
                  description={_({
                    id: "wuBXUn" /* Allow this agent to use its own private memories. */,
                  })}
                  enabled={memoryEnabled}
                  setEnabled={setMemoryEnabled}
                />
                {showMemoryDisabledWarning ? (
                  <AmberNotice>
                    <Trans
                      id="WPsZPS" /* Agent scoped memory is not enabled. Go to Memory > Settings and enable it to use this feat... */
                    />
                  </AmberNotice>
                ) : null}
              </Stack>
            ),
          })
        : null}
      {hasModelSection
        ? agentEditorRenderers({
            sectionCode: "training-files",
            title: _({
              id: "cy9hKy" /* Training files */,
            }),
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
                _={_}
                setTrainingFiles={setTrainingFiles}
                addTrainingFiles={addTrainingFiles}
              />
            ),
          })
        : null}
      {knowledgeBaseTags && showKnowledgeBaseSection
        ? agentEditorRenderers({
            sectionCode: "knowledge-base-access",
            title: _({
              id: "P0InwF" /* Knowledge base access */,
            }),
            indicator: () =>
              renderBadgeLabel(getTrainingDataAccessLabel(trainingDataAcessibility, _)),
            children: (
              <AgentTrainingDataAccess
                trainingDataAcessibility={trainingDataAcessibility}
                setTrainingDataAcessibility={setTrainingDataAcessibility}
                setTags={setTags}
                tags={tags}
                knowledgeBaseTags={knowledgeBaseTags}
                _={_}
              />
            ),
          })
        : null}
      {showDynamicContextSection
        ? agentEditorRenderers({
            sectionCode: "dynamic-context",
            title: _({
              id: "tonI3H" /* Dynamic context */,
            }),
            indicator: () => {
              if (dynamicContextEndpoints?.length > 0)
                return renderBadgeLabel(dynamicContextEndpoints.length);
            },
            children: (
              <>
                <div>
                  {showOrgUserVisibilityLabel ? (
                    <Text as="div" scale="xs" tone="warning">
                      <Trans
                        id="38yscL" /* Your users will not see the endpoints and the content of the Dynamic Context. */
                      />
                    </Text>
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
        title: _({
          id: "ZFQJCK" /* Few-shot prompting */,
        }),
        indicator: () => {
          if (trainingExamples?.length > 0) return renderBadgeLabel(trainingExamples.length);
        },
        children: (
          <>
            <Text as="div" scale="xs" tone="captionGray">
              <Trans
                id="o_o9PY" /* Few-shot prompting is a technique to help the AI agent learn how to respond to users in a... */
              />
              {showOrgUserVisibilityLabel ? (
                <Text as="div" scale="xs" tone="warning">
                  <Trans id="81-Izy" /* Your users will not see these prompts */ />
                </Text>
              ) : null}
            </Text>
            {trainingExamples.length > 0 ? (
              <AgentTrainingExamples
                trainingExamples={trainingExamples}
                setTrainingExamples={setTrainingExamples}
                isGeneratingFields={isGeneratingFields}
                isUpdating={isUpdating}
                _={_}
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
                weight="semibold"
                layout="rowCenter"
                gap="1"
              >
                <Trans id="N9WKcZ" /* Add New Prompt */ />
              </LinkButton>
            </div>
          </>
        ),
      })}
    </Column>
  );
}
