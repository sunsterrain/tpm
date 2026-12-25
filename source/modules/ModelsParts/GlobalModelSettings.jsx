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
import { useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { OrangeSmallNote } from "../components/common/OrangeSmallNote.jsx";
import { NewSystemInstruction } from "../components/common/NewSystemInstruction.jsx";
import { Box } from "../components/ui/Box.jsx";
export function GlobalModelSettings() {
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const [streaming, setStreaming] = useStreaming(true);
  const { defaultModelParameters, setDefaultModelParameters } =
    useDefaultModelParameterSettings();
  const [defaultSystemMessage2, setDefaultSystemMessage2] =
    useState(defaultSystemMessage);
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
        <Paragraph
          tone="strong"
          scale="sm"
          weight="semibold"
          layout="row"
          gap="2"
          antialiased
          leading="5"
        >
          {isMultiModel ? (
            <Trans id="r_OXi2" /* Default primary model */ />
          ) : (
            <Trans id="OtTlfU" /* Default model */ />
          )}
        </Paragraph>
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
            <Row
              antialiased
              textSize="sm"
              weight="semibold"
              gap="2"
              tone="strong"
              leading="5"
            >
              <Trans id="WUMeSt" /* System instruction */ />{" "}
              <LinkButton
                data-element-id="model-settings-system-instruction-reset-button"
                onClick={() => setDefaultSystemMessage2(defaultSystemPrompt)}
                variant="linkAuto"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            </Row>
            {defaultSystemMessage2 !== defaultSystemMessage ? (
              <OrangeSmallNote>
                <Trans id="TKppIR" /* You have unsaved changes. */ />
              </OrangeSmallNote>
            ) : null}
          </SplitRow>
          <NewSystemInstruction
            placeholder={i18n._({
              id: "rHUldn" /* You are a helpful AI assistant. */,
            })}
            value={defaultSystemMessage2}
            rows={3}
            onChange={(event) => setDefaultSystemMessage2(event.target.value)}
          />
          {defaultSystemMessage2 !== defaultSystemMessage ? (
            <Row justify="end" gap="2">
              <ConfirmationButton
                data-element-id="model-settings-system-instruction-revert-button"
                onConfirmed={() =>
                  setDefaultSystemMessage2(defaultSystemMessage)
                }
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
                onClick={() => setDefaultSystemMessage(defaultSystemMessage2)}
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
