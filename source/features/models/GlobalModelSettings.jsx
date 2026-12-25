import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { useDefaultModel, useStreaming } from "./modelPreferences.js";
import { useDefaultSystemMessage } from "../chat/chatPreferences.js";
import { ModelParametersEditor } from "./ModelParametersEditor.jsx";
import { ModelSelector } from "./ModelSelector.jsx";
import { useInstalledModels } from "./useInstalledModels.js";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { useDefaultModelParameterSettings } from "./useDefaultModelParameterSettings.js";
import { defaultModelId, parameterGroups } from "./modelDefaults.js";
import { defaultSystemPrompt } from "../chat/generation/prompts.js";
import { isChatFeatureEnabled } from "../chat/chatFeatures.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { SplitRow } from "../../shared/ui/SplitRow.jsx";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { OrangeSmallNote } from "../../shared/ui/common/OrangeSmallNote.jsx";
import { NewSystemInstruction } from "../../shared/ui/common/NewSystemInstruction.jsx";
import { Box } from "../../shared/ui/Box.jsx";
import { StrongSettingHeading } from "../../shared/ui/layout/StrongSettingHeading.jsx";
import { DefaultPrimaryModelText } from "./DefaultPrimaryModelText.jsx";

export function GlobalModelSettings() {
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const [streaming, setStreaming] = useStreaming(true);
  const { defaultModelParameters, setDefaultModelParameters } =
    useDefaultModelParameterSettings();
  const [inputText, setInputText] = useState(defaultSystemMessage);
  const serverHostConfig = useChatRuntimeContext().serverHostConfig;
  const isChatFeatureEnabledResult = isChatFeatureEnabled(
    "systemMessage",
    serverHostConfig?.chatFeatures,
  );
  const isChatFeatureEnabledResult2 = isChatFeatureEnabled(
    "modelParametersSettings",
    serverHostConfig?.chatFeatures,
  );
  const { installedModels } = useInstalledModels();
  const isMultiModel = Array.isArray(defaultModel);
  const model = isMultiModel ? defaultModel[0] : defaultModel;
  return (
    <Column gap="4">
      <Column gap="2">
        <DefaultPrimaryModelText>
          {isMultiModel ? (
            <Trans id="r_OXi2" /* Default primary model */ />
          ) : (
            <Trans id="OtTlfU" /* Default model */ />
          )}
        </DefaultPrimaryModelText>
        <Box fullWidth maxWidth="md">
          <ModelSelector
            model={model}
            setModel={(model) => {
              setDefaultModel(
                isMultiModel
                  ? [model, ...defaultModel.filter((item) => item !== model)]
                  : model,
              );
            }}
            allModels={installedModels}
          />
        </Box>
      </Column>
      {isChatFeatureEnabledResult ? (
        <Column gap="2">
          <SplitRow wrapItems>
            <StrongSettingHeading>
              <Trans id="WUMeSt" /* System instruction */ />{" "}
              <LinkButton
                data-element-id="model-settings-system-instruction-reset-button"
                onClick={() => setInputText(defaultSystemPrompt)}
                variant="linkAuto"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            </StrongSettingHeading>
            {inputText !== defaultSystemMessage ? (
              <OrangeSmallNote>
                <Trans id="TKppIR" /* You have unsaved changes. */ />
              </OrangeSmallNote>
            ) : null}
          </SplitRow>
          <NewSystemInstruction
            placeholder={i18n._({
              id: "rHUldn" /* You are a helpful AI assistant. */,
            })}
            value={inputText}
            rows={3}
            onChange={(event) => setInputText(event.target.value)}
          />
          {inputText !== defaultSystemMessage ? (
            <Row justify="end" gap="2">
              <ConfirmationButton
                data-element-id="model-settings-system-instruction-revert-button"
                onConfirmed={() => setInputText(defaultSystemMessage)}
                hoverFill="redPressed"
                rounded="xl"
                weight="semibold"
                scale="sm"
                padding="wide"
                wrap="nowrap"
                antialiased
                tone="white"
                fill="redStrong"
                h="10"
                scaleSm="base"
                confirmText={() => (
                  <span
                    data-tooltip-id="global"
                    data-tooltip-content={i18n._({
                      id: "GdhD7H" /* Click again to confirm */,
                    })}
                  >
                    <Trans id="Aqw8Kb" /* Sure? */ />
                  </span>
                )}
              >
                <span>
                  <Trans id="3EbjfR" /* Discard changes */ />
                </span>
              </ConfirmationButton>
              <ThemedButton
                data-element-id="model-settings-system-instruction-save-button"
                onClick={() => setDefaultSystemMessage(inputText)}
                size="size10"
                theme="slate"
              >
                <Trans id="tfDRzk" /* Save */ />
              </ThemedButton>
            </Row>
          ) : null}
        </Column>
      ) : null}
      <ConfigurableToggleSwitch
        data-element-id="model-settings-streaming-toggle"
        labelOrder="last"
        label={i18n._({
          id: "c7CCr7" /* Stream AI responses word by word */,
        })}
        description={i18n._({
          id: "bW1s55" /* Cost estimation will be less accurate when stream response is enabled. */,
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
