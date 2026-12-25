import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../Models.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { useIsFirstRender } from "../ui/InteractionHooks.jsx";
import {
  defaultModelParameters,
  defaultSystemPrompt,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useReducer, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { NewSystemInstruction } from "../components/common/NewSystemInstruction.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
export function ModelSettingsOverrideGlobalToggle({
  modelInfo,
  modelSettings,
  onUpdate,
  overrideGlobalParamsMessage,
}) {
  const { _ } = useLingui();
  const [enabled, setEnabled] = useState(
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
    const setTimeoutResult = setTimeout(() => {
      onUpdate({
        modelParameters,
        overrideGlobalParams: enabled,
      });
    }, 100);
    return () => {
      clearTimeout(setTimeoutResult);
    };
  }, [modelParameters, enabled]);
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
            enabled={enabled}
            setEnabled={(enabled) => setEnabled(enabled)}
          />
        </div>
        <Stack
          space="4"
          mt="6"
          className={joinClassNames(
            !enabled && "opacity-30 pointer-events-none",
          )}
        >
          <Column gap="2">
            <SplitRow wrapItems>
              <Row
                antialiased
                textSize="sm"
                weight="semibold"
                gap="2"
                className="text-slate-900 leading-5 dark:text-white"
              >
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
              </Row>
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
              modelInfo.supportedParameters ||
              parameterGroups[modelInfo.apiType]
            }
            allowCustomParams={true}
          />
        </Stack>
      </Stack>
    );
  }
  return null;
}
