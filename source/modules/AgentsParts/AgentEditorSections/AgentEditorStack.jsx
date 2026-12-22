import { Column } from "../../components/ui/Column.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { StartBorderedBlock } from "../../components/common/StartBorderedBlock.jsx";
import { ModelParametersEditor } from "../../providers/ModelParametersEditor.jsx";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { AgentsEditorAssignModelCheckbox } from "./AgentsEditorAssignModelCheckbox.jsx";
export function AgentEditorStack({
  _,
  allowSettingModelParameters,
  renderSpan,
  agentEditorRenderers,
  enabled2: enabled,
  enabled5,
  agentEditorStateItems,
  modelParameters,
  setEnabled2: setEnabled,
  setEnabled5,
  setModelParameters,
  setState11: setState,
  agentEditorState,
}) {
  return (
    <Column gap="1">
      <Paragraph
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="MjtRXA" /* Base model */ />
      </Paragraph>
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
          if (enabled)
            return renderSpan(
              agentEditorStateItems?.find(
                (agentEditorStateItem) =>
                  agentEditorStateItem?.id === agentEditorState,
              )?.title,
            );
        },
        children: (
          <>
            <AgentsEditorAssignModelCheckbox
              _={_}
              enabled2={enabled}
              agentEditorStateItems={agentEditorStateItems}
              setEnabled2={setEnabled}
              setEnabled5={setEnabled5}
              setState11={setState}
              agentEditorState={agentEditorState}
            />
            {enabled && allowSettingModelParameters ? (
              <Column gap="2">
                <div>
                  <LabeledToggleSwitch
                    data-element-id="agents-editor-assign-model-params-checkbox"
                    className="text-gray-200"
                    label={_({
                      id: "Yokrq5" /* Assign custom model parameters for this AI agent */,
                    })}
                    enabled={enabled5}
                    setEnabled={setEnabled5}
                  />
                </div>
                {enabled5 ? (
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
