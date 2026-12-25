import { Column } from "../../../shared/ui/Column.jsx";
import { Trans } from "@lingui/react";
import { LabeledToggleSwitch } from "../../../shared/ui/LabeledToggleSwitch.jsx";
import { StartBorderedBlock } from "../../../shared/ui/common/StartBorderedBlock.jsx";
import { ModelParametersEditor } from "../../models/ModelParametersEditor.jsx";
import { parameterGroups } from "../../models/modelDefaults.js";
import { AgentModelAssignment } from "./AgentModelAssignment.jsx";
import { FormGroupCaption } from "../ui/FormGroupCaption.jsx";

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
}) {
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
