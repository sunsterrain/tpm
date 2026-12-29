import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { ModelParametersEditor } from "./ModelParametersEditor.tsx";
import { useIsFirstRender } from "../../shared/hooks/InteractionHooks.ts";
import { defaultModelParameters, parameterGroups } from "./modelDefaults.ts";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useReducer, useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { NewSystemInstruction } from "./ui/NewSystemInstruction.tsx";
import { StrongSettingHeading } from "./ui/StrongSettingHeading.tsx";
import type { Model, ModelParameters } from "../../shared/types";

interface ModelParameterOverridesProps {
  modelInfo: Model | undefined;
  modelSettings: any;
  onUpdate: (event: { modelParameters: ModelParameters; overrideGlobalParams: any }) => void;
  overrideGlobalParamsMessage?: boolean;
}

export function ModelParameterOverrides({
  modelInfo,
  modelSettings,
  onUpdate,
  overrideGlobalParamsMessage,
}: ModelParameterOverridesProps) {
  const { _ } = useLingui();
  const [overrideGlobalParams, setOverrideGlobalParams] = useState(
    modelSettings?.overrideGlobalParams ?? false,
  );
  const [modelParameters, setModelParameters] = useReducer(
    (parameters, changes) => ({
      ...parameters,
      ...changes,
    }),
    {
      ...defaultModelParameters,
      streaming: true,
      systemMessage: defaultSystemPrompt,
      ...modelSettings?.modelParameters,
    },
  );
  const isFirstRender = useIsFirstRender();
  useEffect(() => {
    if (isFirstRender) return;
    const timeoutID = setTimeout(() => {
      onUpdate({
        modelParameters,
        overrideGlobalParams,
      });
    }, 100);
    return () => {
      clearTimeout(timeoutID);
    };
  }, [modelParameters, overrideGlobalParams]);
  if (modelInfo) {
    return (
      <Stack textSize="sm">
        <div>
          <ConfigurableToggleSwitch
            data-element-id="model-settings-override-global-toggle"
            label={
              overrideGlobalParamsMessage || (
                <Trans id="ulC6II" /* Override Global Model Parameters */ />
              )
            }
            labelOrder="last"
            enabled={overrideGlobalParams}
            setEnabled={(enabled) => setOverrideGlobalParams(enabled)}
          />
        </div>
        <Stack
          space="4"
          mt="6"
          clickThrough={!overrideGlobalParams}
          opacity={!overrideGlobalParams ? "30" : undefined}
        >
          <Column gap="2">
            <SplitRow wrapItems>
              <StrongSettingHeading>
                <Trans id="WUMeSt" /* System instruction */ />{" "}
                <LinkButton
                  data-element-id="model-settings-system-instruction-reset-button"
                  onClick={() =>
                    setModelParameters({
                      systemMessage: defaultSystemPrompt,
                    })
                  }
                  variant="linkAuto"
                  scale="xs"
                >
                  (<Trans id="L-rMC9" /* Reset to default */ />)
                </LinkButton>
              </StrongSettingHeading>
            </SplitRow>
            <NewSystemInstruction
              placeholder={_({
                id: "rHUldn" /* You are a helpful AI assistant. */,
              })}
              value={modelParameters.systemMessage}
              onChange={(event) =>
                setModelParameters({
                  systemMessage: event.target.value,
                })
              }
              rows={3}
            />
          </Column>
          <ConfigurableToggleSwitch
            data-element-id="model-settings-streaming-toggle"
            labelOrder="last"
            label={_({
              id: "c7CCr7" /* Stream AI responses word by word */,
            })}
            description={_({
              id: "bW1s55" /* Cost estimation will be less accurate when stream response is enabled. */,
            })}
            enabled={modelParameters.streaming}
            setEnabled={(streaming) =>
              setModelParameters({
                streaming,
              })
            }
          />
          <ModelParametersEditor
            modelParameters={modelParameters}
            onPatchModelParameters={setModelParameters}
            supportedParameters={
              modelInfo.supportedParameters || parameterGroups[modelInfo.apiType]
            }
            allowCustomParams={true}
          />
        </Stack>
      </Stack>
    );
  }
  return null;
}
