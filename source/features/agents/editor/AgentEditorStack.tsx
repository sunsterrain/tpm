import { Column } from "../../../shared/ui/Column.tsx";
import { Trans } from "@lingui/react";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.tsx";
import { StartBorderedBlock } from "../../../shared/ui/common/StartBorderedBlock.tsx";
import { ModelParametersEditor } from "../../models/ModelParametersEditor.tsx";
import { parameterGroups } from "../../models/modelDefaults.ts";
import { AgentModelAssignment } from "./AgentModelAssignment.tsx";
import { FormGroupCaption } from "../ui/FormGroupCaption.tsx";
import type { ModelParameters, Translate } from "../../../shared/types";
import type { Dispatch, ReactElement, ReactNode, SetStateAction } from "react";

interface AgentEditorStackProps {
  _: Translate;
  allowSettingModelParameters: boolean;
  renderBadgeLabel: (label: string | number | null) => ReactNode;
  agentEditorRenderers: (
    value:
      | { sectionCode: string; title: string; indicator: () => void; children: ReactElement }
      | ReactNode,
  ) => any;
  isEnforceDefaultModel: boolean;
  isEnforceModelParameters: boolean;
  availableModels: any[];
  modelParameters: Partial<ModelParameters>;
  setIsEnforceDefaultModel: Dispatch<SetStateAction<boolean>>;
  setIsEnforceModelParameters: Dispatch<SetStateAction<boolean>>;
  setModelParameters: (args: [any]) => void;
  setDefaultModel: Dispatch<SetStateAction<string | null>>;
  defaultModel: string | null;
}

export function AgentEditorStack({
  _,
  allowSettingModelParameters,
  renderBadgeLabel,
  agentEditorRenderers,
  isEnforceDefaultModel,
  isEnforceModelParameters,
  availableModels,
  modelParameters,
  setIsEnforceDefaultModel,
  setIsEnforceModelParameters,
  setModelParameters,
  setDefaultModel,
  defaultModel,
}: AgentEditorStackProps) {
  return (
    <Column gap="1">
      <FormGroupCaption>
        <Trans id="MjtRXA" /* Base model */ />
      </FormGroupCaption>
      {agentEditorRenderers({
        sectionCode: "model-parameters",
        title: allowSettingModelParameters
          ? _({
              id: "2_J7Pw" /* Model & parameters */,
            })
          : _({
              id: "scu3wk" /* Model */,
            }),
        indicator: () => {
          if (isEnforceDefaultModel)
            return renderBadgeLabel(
              availableModels?.find((model) => model?.id === defaultModel)?.title,
            );
        },
        children: (
          <>
            <AgentModelAssignment
              _={_}
              isEnforceDefaultModel={isEnforceDefaultModel}
              availableModels={availableModels}
              setIsEnforceDefaultModel={setIsEnforceDefaultModel}
              setIsEnforceModelParameters={setIsEnforceModelParameters}
              setDefaultModel={setDefaultModel}
              defaultModel={defaultModel}
            />
            {isEnforceDefaultModel && allowSettingModelParameters ? (
              <Column gap="2">
                <div>
                  <LabeledToggleSwitch
                    data-element-id="agents-editor-assign-model-params-checkbox"
                    className="text-gray-200"
                    label={_({
                      id: "Yokrq5" /* Assign custom model parameters for this AI agent */,
                    })}
                    enabled={isEnforceModelParameters}
                    setEnabled={setIsEnforceModelParameters}
                  />
                </div>
                {isEnforceModelParameters ? (
                  <StartBorderedBlock>
                    <ModelParametersEditor
                      modelParameters={modelParameters}
                      onPatchModelParameters={setModelParameters}
                      supportedParameters={parameterGroups.global}
                      allowCustomParams={true}
                    />
                  </StartBorderedBlock>
                ) : null}
              </Column>
            ) : null}
          </>
        ),
      })}
    </Column>
  );
}
