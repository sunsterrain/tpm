import { tooltip } from "../../shared/ui/tooltip.ts";
import { ConfigurableToggleSwitch } from "../../shared/ui/ConfigurableToggleSwitch.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.tsx";
import { useDefaultModel, useStreaming } from "./modelPreferences.ts";
import { useDefaultSystemMessage } from "../chat/chatPreferences.ts";
import { ModelParametersEditor } from "./ModelParametersEditor.tsx";
import { ModelSelector } from "./ModelSelector.tsx";
import { useInstalledModels } from "./useInstalledModels.ts";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.tsx";
import { useDefaultModelParameterSettings } from "./useDefaultModelParameterSettings.ts";
import { defaultModelId, parameterGroups } from "./modelDefaults.ts";
import { defaultSystemPrompt } from "../chat/generation/prompts.ts";
import { isChatFeatureEnabled } from "../chat/chatFeatures.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { useState } from "react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Column } from "../../shared/ui/Column.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { SplitRow } from "../../shared/ui/SplitRow.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { OrangeSmallNote } from "../../shared/ui/common/OrangeSmallNote.tsx";
import { NewSystemInstruction } from "./ui/NewSystemInstruction.tsx";
import { Box } from "../../shared/ui/Box.tsx";
import { StrongSettingHeading } from "./ui/StrongSettingHeading.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import type { TextProps } from "../../shared/ui/Text.tsx";

function DefaultPrimaryModelText(props: TextProps) {
  return (
    <Paragraph
      tone="strong"
      scale="sm"
      weight="semibold"
      layout="row"
      gap="2"
      antialiased
      leading="5"
      {...props}
    />
  );
}

export function GlobalModelSettings() {
  const [defaultModel, setDefaultModel] = useDefaultModel(defaultModelId);
  const [defaultSystemMessage, setDefaultSystemMessage] =
    useDefaultSystemMessage(defaultSystemPrompt);
  const [streaming, setStreaming] = useStreaming(true);
  const { defaultModelParameters, setDefaultModelParameters } = useDefaultModelParameterSettings();
  const [inputText, setInputText] = useState(defaultSystemMessage);
  const serverHostConfig = useChatRuntimeContext().serverHostConfig;
  const isSystemMessageEnabled = isChatFeatureEnabled(
    "systemMessage",
    serverHostConfig?.chatFeatures,
  );
  const canEditParameters = isChatFeatureEnabled(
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
                  ? [model, ...defaultModel.filter((item: string) => item !== model)]
                  : model,
              );
            }}
            allModels={installedModels}
          />
        </Box>
      </Column>
      {isSystemMessageEnabled ? (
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
                    {...tooltip(
                      i18n._({
                        id: "GdhD7H" /* Click again to confirm */,
                      }),
                    )}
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
      {canEditParameters ? (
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
