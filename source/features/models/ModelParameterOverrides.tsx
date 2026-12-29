import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { ModelParametersEditor } from "./ModelParametersEditor.tsx";
import { useIsFirstRender } from "../../shared/hooks/InteractionHooks.ts";
import { defaultModelParameters, parameterGroups } from "./modelDefaults.ts";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useReducer, useState } from "react";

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
  const { _: translate } = useLingui();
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
      <div className="text-sm">
        <div>
          <ConfigurableToggleSwitch
            data-element-id="model-settings-override-global-toggle"
            label={overrideGlobalParamsMessage || <Trans id="Override Global Model Parameters" />}
            labelOrder="last"
            enabled={overrideGlobalParams}
            setEnabled={(enabled) => setOverrideGlobalParams(enabled)}
          />
        </div>
        <div
          className={`space-y-4 mt-6 ${!overrideGlobalParams ? "pointer-events-none" : ""} ${!overrideGlobalParams ? "opacity-30" : ""}`}
        >
          <div className="flex flex-col gap-2">
            <div className="flex justify-between items-center flex-wrap">
              <StrongSettingHeading>
                <Trans id="System instruction" />{" "}
                <LinkButton
                  data-element-id="model-settings-system-instruction-reset-button"
                  onClick={() =>
                    setModelParameters({
                      systemMessage: defaultSystemPrompt,
                    })
                  }
                  variant="linkAuto"
                  className="text-xs"
                >
                  (<Trans id="Reset to default" />)
                </LinkButton>
              </StrongSettingHeading>
            </div>
            <NewSystemInstruction
              placeholder={translate("You are a helpful AI assistant.")}
              value={modelParameters.systemMessage}
              onChange={(event) =>
                setModelParameters({
                  systemMessage: event.target.value,
                })
              }
              rows={3}
            />
          </div>
          <ConfigurableToggleSwitch
            data-element-id="model-settings-streaming-toggle"
            labelOrder="last"
            label={translate("Stream AI responses word by word")}
            description={translate(
              "Cost estimation will be less accurate when stream response is enabled.",
            )}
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
        </div>
      </div>
    );
  }
  return null;
}
