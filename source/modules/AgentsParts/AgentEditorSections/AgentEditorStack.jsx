import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Trans } from "@lingui/react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { LabeledToggleSwitch } from "../../ui/LabeledToggleSwitch.jsx";
import { StartBorderedBlock } from "../../components/common/StartBorderedBlock.jsx";
import { ModelParametersEditor } from "../../providers/ModelParametersEditor.jsx";
import { parameterGroups } from "../../ChatUtilities.jsx";
import { AgentsEditorAssignModelCheckbox } from "./AgentsEditorAssignModelCheckbox.jsx";
export function AgentEditorStack({
  _,
  allowSettingModelParameters,
  callback11,
  callback12,
  enabled2,
  enabled5,
  items2,
  modelParameters,
  setEnabled2,
  setEnabled5,
  setModelParameters,
  setState11,
  state11,
}) {
  return (
    <Stack layout="column" gap="1">
      <Text
        as="p"
        px="2"
        scale="sm"
        className="cursor-default"
        tone="captionGray"
        weight="semibold"
      >
        <Trans id="MjtRXA" />
      </Text>
      {callback12({
        sectionCode: "model-parameters",
        title: allowSettingModelParameters
          ? _({
              id: "2_J7Pw",
            })
          : _({
              id: "scu3wk",
            }),
        indicator: () => {
          if (enabled2)
            return callback11(
              items2?.find((item) => item?.id === state11)?.title,
            );
        },
        children: (
          <ReactJsxRuntime.Fragment>
            <AgentsEditorAssignModelCheckbox
              _={_}
              enabled2={enabled2}
              items2={items2}
              setEnabled2={setEnabled2}
              setEnabled5={setEnabled5}
              setState11={setState11}
              state11={state11}
            />
            {enabled2 && allowSettingModelParameters ? (
              <Stack layout="column" gap="2">
                <div>
                  <LabeledToggleSwitch
                    data-element-id="agents-editor-assign-model-params-checkbox"
                    className="text-gray-200"
                    label={_({
                      id: "Yokrq5",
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
              </Stack>
            ) : null}
          </ReactJsxRuntime.Fragment>
        ),
      })}
    </Stack>
  );
}
