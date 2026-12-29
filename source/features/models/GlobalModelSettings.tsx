import { type ComponentProps, useState } from "react";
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

import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { OrangeSmallNote } from "../../shared/ui/common/OrangeSmallNote.tsx";
import { NewSystemInstruction } from "./ui/NewSystemInstruction.tsx";

import { StrongSettingHeading } from "./ui/StrongSettingHeading.tsx";

function DefaultPrimaryModelText(props: ComponentProps<"p">) {
  return (
    <p
      className="text-slate-900 dark:text-white text-sm font-semibold flex items-center gap-2 antialiased leading-5"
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
    <div className="flex flex-col gap-4">
      <div className="flex flex-col gap-2">
        <DefaultPrimaryModelText>
          {isMultiModel ? <Trans id="Default primary model" /> : <Trans id="Default model" />}
        </DefaultPrimaryModelText>
        <div className="w-full max-w-md">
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
        </div>
      </div>
      {isSystemMessageEnabled ? (
        <div className="flex flex-col gap-2">
          <div className="flex justify-between items-center flex-wrap">
            <StrongSettingHeading>
              <Trans id="System instruction" />{" "}
              <LinkButton
                data-element-id="model-settings-system-instruction-reset-button"
                onClick={() => setInputText(defaultSystemPrompt)}
                variant="linkAuto"
                className="text-xs"
              >
                (<Trans id="Reset to default" />)
              </LinkButton>
            </StrongSettingHeading>
            {inputText !== defaultSystemMessage ? (
              <OrangeSmallNote>
                <Trans id="You have unsaved changes." />
              </OrangeSmallNote>
            ) : null}
          </div>
          <NewSystemInstruction
            placeholder={i18n._("You are a helpful AI assistant.")}
            value={inputText}
            rows={3}
            onChange={(event) => setInputText(event.target.value)}
          />
          {inputText !== defaultSystemMessage ? (
            <div className="flex items-center justify-end gap-2">
              <ConfirmationButton
                data-element-id="model-settings-system-instruction-revert-button"
                onConfirmed={() => setInputText(defaultSystemMessage)}
                className="hover:bg-red-600/80 active:bg-red-600/75 rounded-xl font-semibold text-sm px-4 whitespace-nowrap antialiased text-white bg-red-600 h-10 sm:text-base"
                confirmText={() => (
                  <span {...tooltip(i18n._("Click again to confirm"))}>
                    <Trans id="Sure?" />
                  </span>
                )}
              >
                <span>
                  <Trans id="Discard changes" />
                </span>
              </ConfirmationButton>
              <ThemedButton
                data-element-id="model-settings-system-instruction-save-button"
                onClick={() => setDefaultSystemMessage(inputText)}
                size="size10"
                theme="slate"
              >
                <Trans id="Save" />
              </ThemedButton>
            </div>
          ) : null}
        </div>
      ) : null}
      <ConfigurableToggleSwitch
        data-element-id="model-settings-streaming-toggle"
        labelOrder="last"
        label={i18n._("Stream AI responses word by word")}
        description={i18n._(
          "Cost estimation will be less accurate when stream response is enabled.",
        )}
        enabled={streaming}
        setEnabled={setStreaming}
      />
      {canEditParameters ? (
        <div className="text-sm pb-6">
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
        </div>
      ) : null}
    </div>
  );
}
