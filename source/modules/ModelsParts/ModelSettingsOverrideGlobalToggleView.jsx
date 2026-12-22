import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import "../Models.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { useIsFirstRender } from "../ui/InteractionHooks.jsx";
import {
  defaultModelParameters,
  defaultSystemPrompt,
  joinClassNames,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { NewSystemInstruction } from "../components/common/NewSystemInstruction.jsx";
export function ModelSettingsOverrideGlobalToggleView({
  modelInfo,
  modelSettings,
  onUpdate,
  overrideGlobalParamsMessage,
}) {
  let { _: _ } = useLingui(),
    [enabled, setEnabled] = React.useState(
      modelSettings?.overrideGlobalParams ?? false,
    ),
    [modelParameters, setModelParameters] = React.useReducer(
      (value, value2) => ({
        ...value,
        ...value2,
      }),
      {
        ...defaultModelParameters,
        streaming: true,
        systemMessage: defaultSystemPrompt,
        ...modelSettings?.modelParameters,
      },
    ),
    isFirstRender = useIsFirstRender();
  return (React.useEffect(() => {
    if (isFirstRender) return;
    let setTimeoutResult = setTimeout(() => {
      onUpdate({
        modelParameters,
        overrideGlobalParams: enabled,
      });
    }, 100);
    return () => {
      clearTimeout(setTimeoutResult);
    };
  }, [modelParameters, enabled]),
  modelInfo) ? (
    <Stack textSize="sm">
      <div>
        <ConfigurableToggleSwitch
          data-element-id="model-settings-override-global-toggle"
          label={overrideGlobalParamsMessage || <Trans id="ulC6II" />}
          labelOrder="last"
          enabled={enabled}
          setEnabled={(enabled2) => setEnabled(enabled2)}
        />
      </div>
      <Stack
        space="4"
        mt="6"
        className={joinClassNames(!enabled && "opacity-30 pointer-events-none")}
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
              <Trans id="WUMeSt" />{" "}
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
                (<Trans id="L-rMC9" />)
              </LinkButton>
            </Row>
          </SplitRow>
          <NewSystemInstruction
            placeholder={_({
              id: "rHUldn",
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
            id: "c7CCr7",
          })}
          description={_({
            id: "bW1s55",
          })}
          enabled={modelParameters.streaming}
          setEnabled={(value) =>
            setModelParameters({
              streaming: value,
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
  ) : null;
}
