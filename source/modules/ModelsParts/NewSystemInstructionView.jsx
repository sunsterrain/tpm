import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import {
  useDefaultModel,
  useDefaultSystemMessage,
  useStreaming,
} from "../Models.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { useInstalledModels } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDefaultModelParameterSettings } from "../providers/DefaultModelParametersHook.jsx";
import {
  defaultModelId,
  defaultSystemPrompt,
  isChatFeatureEnabled,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { OrangeSmallNote } from "../components/common/OrangeSmallNote.jsx";
import { NewSystemInstruction } from "../components/common/NewSystemInstruction.jsx";
export function NewSystemInstructionView() {
  let [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] =
      useDefaultSystemMessage(defaultSystemPrompt),
    [streaming, setStreaming] = useStreaming(true),
    { defaultModelParameters, setDefaultModelParameters } =
      useDefaultModelParameterSettings(),
    [value, setValue] = React.useState(defaultSystemMessage),
    serverHostConfig = useChatRuntimeContext().serverHostConfig,
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "systemMessage",
      serverHostConfig?.chatFeatures,
    ),
    isChatFeatureEnabledResult2 = isChatFeatureEnabled(
      "modelParametersSettings",
      serverHostConfig?.chatFeatures,
    ),
    { installedModels } = useInstalledModels(),
    value2 = Array.isArray(defaultModel),
    model = value2 ? defaultModel[0] : defaultModel;
  return (
    <Column gap="4">
      <Column gap="2">
        <Paragraph
          tone="strong"
          scale="sm"
          weight="semibold"
          layout="row"
          gap="2"
          antialiased
          className="leading-5"
        >
          {value2 ? <Trans id="r_OXi2" /> : <Trans id="OtTlfU" />}
        </Paragraph>
        <div className="max-w-md w-full">
          <ModelSelector
            model={model}
            setModel={(value3) => {
              setDefaultModel(
                value2
                  ? [value3, ...defaultModel.filter((item) => item !== value3)]
                  : value3,
              );
            }}
            allModels={installedModels}
          />
        </div>
      </Column>
      {isChatFeatureEnabledResult ? (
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
                onClick={() => setValue(defaultSystemPrompt)}
                variant="linkAuto"
                scale="xs"
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            </Row>
            {value !== defaultSystemMessage ? (
              <OrangeSmallNote>
                <Trans id="TKppIR" />
              </OrangeSmallNote>
            ) : null}
          </SplitRow>
          <NewSystemInstruction
            placeholder={i18n._({
              id: "rHUldn",
            })}
            value={value}
            rows={3}
            onChange={(event) => setValue(event.target.value)}
          />
          {value !== defaultSystemMessage ? (
            <Row justify="end" gap="2">
              <ConfirmationButton
                data-element-id="model-settings-system-instruction-revert-button"
                onConfirmed={() => setValue(defaultSystemMessage)}
                className="text-sm sm:text-base whitespace-nowrap antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"
                confirmText={() => (
                  <span
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H",
                    })}
                  >
                    <Trans id="Aqw8Kb" />
                  </span>
                )}
              >
                <span>
                  <Trans id="3EbjfR" />
                </span>
              </ConfirmationButton>
              <ThemedButton
                data-element-id="model-settings-system-instruction-save-button"
                onClick={() => setDefaultSystemMessage(value)}
                size="size10"
                theme="slate"
              >
                <Trans id="tfDRzk" />
              </ThemedButton>
            </Row>
          ) : null}
        </Column>
      ) : null}
      <ConfigurableToggleSwitch
        data-element-id="model-settings-streaming-toggle"
        labelOrder="last"
        label={i18n._({
          id: "c7CCr7",
        })}
        description={i18n._({
          id: "bW1s55",
        })}
        enabled={streaming}
        setEnabled={setStreaming}
      />
      {isChatFeatureEnabledResult2 ? (
        <Stack textSize="sm" pb="6">
          <ModelParametersEditor
            modelParameters={defaultModelParameters}
            onPatchModelParameters={(event) =>
              setDefaultModelParameters((previousDefaultModelParameters) => ({
                ...previousDefaultModelParameters,
                ...event,
              }))
            }
            supportedParameters={parameterGroups.global}
          />
        </Stack>
      ) : null}
    </Column>
  );
}
