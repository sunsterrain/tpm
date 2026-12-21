import { LabeledToggleSwitch } from "../ui/LabeledToggleSwitch.jsx";
import { InfoCircleIcon } from "../icons/InfoCircleIcon.jsx";
import * as React from "react";
import "../ChatPage.jsx";
import { CheckIcon } from "../icons/ReactIconsMediumPack.jsx";
import { ModelParametersEditor } from "../providers/ModelParametersEditor.jsx";
import { ModelSelector } from "../providers/ModelSelector.jsx";
import { AppDialog } from "../Dialog.jsx";
import {
  isChatFeatureEnabled,
  defaultSystemPrompt,
  parameterGroups,
} from "../ChatUtilities.jsx";
import { InstalledModelsHook } from "../providers/InstalledModelsHook.jsx";
import { useChatRuntimeContext } from "../chat/ChatRuntimeContext.jsx";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { ModelSettingsModalTitle } from "../components/text/ModelSettingsModalTitle.jsx";
import { Row2, RowBetween } from "../components/layout/Row.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { UnderlineButtonXs } from "../components/buttons/TextButtons.jsx";
import { ModelSettingsSystemInstructionHelpLink } from "../components/links/ModelSettingsSystemInstructionHelpLink.jsx";
import { NewSystemInstruction3 } from "../components/forms/NewSystemInstruction3.jsx";
import { ModelSettingsAdvancedToggleButton } from "../components/buttons/ModelSettingsAdvancedToggleButton.jsx";
import { SaveModelSettingsButton } from "../components/buttons/SaveModelSettingsButton.jsx";
import { ModelSettingsCancelButton } from "../components/buttons/ModelSettingsCancelButton.jsx";
export function ModelSettingsDialog({
  open,
  setOpen,
  modelInfo,
  setModel,
  modelParameters,
  onUpdateModelParameters,
  streaming,
  setStreaming,
  systemMessage,
  setSystemMessage,
  showSystemMessage = true,
  allowChangeModel,
  showHeader = true,
  isMultiModelMode,
}) {
  let model2 = modelInfo?.id,
    [modelParameters2, setModelParameters2] = React.useState(modelParameters),
    [model, setModel2] = React.useState(model2),
    [value, setValue] = React.useState(systemMessage),
    [enabled, setEnabled] = React.useState(streaming),
    [_, callback] = React.useState(null),
    [flag, setFlag] = React.useState(false),
    chatRuntimeContext = useChatRuntimeContext(),
    { links } = chatRuntimeContext.serverHostConfig || {},
    { installedModels } = InstalledModelsHook(),
    isChatFeatureEnabledResult = isChatFeatureEnabled(
      "modelParametersSettings",
      chatRuntimeContext.serverHostConfig?.chatFeatures,
    );
  React.useEffect(() => {
    if (void 0 !== model2) {
      setModel2(model2);
      setValue(systemMessage);
      setModelParameters2(modelParameters);
      setEnabled(streaming);
    }
  }, [systemMessage, model2, modelParameters, streaming]);
  let callback2 = () => {
    callback("");
    setModel?.(model);
    onUpdateModelParameters?.(modelParameters2);
    setStreaming?.(enabled);
    setSystemMessage?.(value);
  };
  return (
    <AppDialog
      data-element-id="model-settings-dialog"
      max={true}
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
      <div className="@container w-full">
        <div className="grid grid-cols-1 @[1000px]:grid-cols-2 gap-6">
          {showHeader ? (
            <div>
              <ModelSettingsModalTitle>
                <span>
                  <Trans id="VdtyvK" />
                </span>
              </ModelSettingsModalTitle>
              <div className="flex items-center justify-center mx-auto px-3 py-1 bg-yellow-300 rounded-full text-xs w-fit text-yellow-900 mt-2">
                <Trans id="P-2e0U" />
              </div>
            </div>
          ) : null}
          <div className="space-y-4 mt-4">
            {isMultiModelMode ? (
              <div className="border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl">
                <Row2>
                  <InfoCircleIcon
                    className="h-5 w-5 text-yellow-500 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3">
                    <p>
                      <Trans id="5qctn8" />
                    </p>
                  </div>
                </Row2>
              </div>
            ) : null}
            {allowChangeModel ? (
              <Stack2>
                <RowBetween>
                  <label className="block text-sm font-medium leading-6">
                    <Trans id="scu3wk" />
                  </label>
                </RowBetween>
                <ModelSelector
                  allModels={installedModels}
                  model={model}
                  setModel={setModel2}
                  inputClassName="w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white"
                />
              </Stack2>
            ) : null}
            {showSystemMessage ? (
              <div>
                <RowBetween>
                  <div className="block text-sm font-medium leading-6">
                    <Trans id="MfdckZ" />{" "}
                    <UnderlineButtonXs
                      data-element-id="model-settings-system-instruction-reset-button"
                      onClick={() => setValue(defaultSystemPrompt)}
                    >
                      (<Trans id="L-rMC9" />)
                    </UnderlineButtonXs>
                  </div>
                  <ModelSettingsSystemInstructionHelpLink
                    target="_blank"
                    rel="noreferrer noopener"
                    href={
                      links?.initialSystemInstructionGuide ||
                      "/guide/initial-system-instruction"
                    }
                  >
                    <Trans id="zwWKhA" />
                    {" →"}
                  </ModelSettingsSystemInstructionHelpLink>
                </RowBetween>
                <NewSystemInstruction3
                  placeholder={i18n._({
                    id: "rHUldn",
                  })}
                  value={value}
                  rows={3}
                  onChange={(event) => setValue(event.target.value)}
                  onKeyDown={(event) => {
                    if (
                      "Enter" === event.key &&
                      (event.metaKey || event.ctrlKey)
                    ) {
                      callback2();
                      setOpen(false);
                    }
                  }}
                />
              </div>
            ) : null}
            <LabeledToggleSwitch
              data-element-id="model-settings-streaming-toggle"
              label={i18n._({
                id: "c7CCr7",
              })}
              description={i18n._({
                id: "bW1s55",
              })}
              enabled={enabled}
              setEnabled={setEnabled}
            />
            {isChatFeatureEnabledResult ? (
              <div>
                <ModelSettingsAdvancedToggleButton
                  onClick={() => setFlag((previousFlag) => !previousFlag)}
                >
                  {flag ? "⏷" : "⏵"} <Trans id="mGLgVd" />
                </ModelSettingsAdvancedToggleButton>
                {flag ? (
                  <div className="mt-2">
                    <ModelParametersEditor
                      modelParameters={modelParameters2}
                      onPatchModelParameters={(event) =>
                        setModelParameters2((previousModelParameters2) => ({
                          ...previousModelParameters2,
                          ...event,
                        }))
                      }
                      supportedParameters={
                        modelInfo?.supportedParameters || parameterGroups.global
                      }
                    />
                  </div>
                ) : null}
              </div>
            ) : null}
          </div>
          {_ ? <div className="text-red-500 text-sm mt-2">{_}</div> : null}
          <div className="text-center flex items-center justify-center gap-2">
            <SaveModelSettingsButton
              onClick={() => {
                callback2();
                setOpen(false);
              }}
            >
              <CheckIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" />
              </span>
            </SaveModelSettingsButton>
            <ModelSettingsCancelButton
              onClick={() => {
                setModel2(model2);
                setValue(systemMessage);
                setModelParameters2(modelParameters);
                setEnabled(streaming);
                setOpen(false);
              }}
            >
              <Trans id="dEgA5A" />
            </ModelSettingsCancelButton>
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
