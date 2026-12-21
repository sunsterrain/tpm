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
  let p = modelInfo?.id,
    [modelParameters2, setModelParameters2] = React.useState(modelParameters),
    [model, setModel2] = React.useState(p),
    [y, k] = React.useState(systemMessage),
    [enabled, setEnabled] = React.useState(streaming),
    [_, O] = React.useState(null),
    [S, L] = React.useState(false),
    M = useChatRuntimeContext(),
    { links } = M.serverHostConfig || {},
    { installedModels } = InstalledModelsHook(),
    P = isChatFeatureEnabled(
      "modelParametersSettings",
      M.serverHostConfig?.chatFeatures,
    );
  React.useEffect(() => {
    if (void 0 !== p) {
      setModel2(p);
      k(systemMessage);
      setModelParameters2(modelParameters);
      setEnabled(streaming);
    }
  }, [systemMessage, p, modelParameters, streaming]);
  let T = () => {
    O("");
    setModel?.(model);
    onUpdateModelParameters?.(modelParameters2);
    setStreaming?.(enabled);
    setSystemMessage?.(y);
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
              <h2
                data-element-id="model-settings-modal-title"
                className="text-center text-xl font-semibold"
              >
                <span>
                  <Trans id="VdtyvK" />
                </span>
              </h2>
              <div className="flex items-center justify-center mx-auto px-3 py-1 bg-yellow-300 rounded-full text-xs w-fit text-yellow-900 mt-2">
                <Trans id="P-2e0U" />
              </div>
            </div>
          ) : null}
          <div className="space-y-4 mt-4">
            {isMultiModelMode ? (
              <div className="border border-yellow-400 dark:border-yellow-400/60 bg-yellow-50 dark:bg-yellow-900/30 p-4 rounded-xl">
                <div className="flex items-center gap-2">
                  <InfoCircleIcon
                    className="h-5 w-5 text-yellow-500 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="text-sm text-yellow-700 dark:text-yellow-300 space-y-3">
                    <p>
                      <Trans id="5qctn8" />
                    </p>
                  </div>
                </div>
              </div>
            ) : null}
            {allowChangeModel ? (
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-sm font-medium leading-6">
                    <Trans id="scu3wk" />
                  </label>
                </div>
                <ModelSelector
                  allModels={installedModels}
                  model={model}
                  setModel={setModel2}
                  inputClassName="w-full cursor-default !rounded-md bg-white text-start text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white"
                />
              </div>
            ) : null}
            {showSystemMessage ? (
              <div>
                <div className="flex items-center justify-between">
                  <div className="block text-sm font-medium leading-6">
                    <Trans id="MfdckZ" />{" "}
                    <button
                      data-element-id="model-settings-system-instruction-reset-button"
                      onClick={() => k(defaultSystemPrompt)}
                      className="text-blue-500 hover:underline text-xs"
                    >
                      (<Trans id="L-rMC9" />)
                    </button>
                  </div>
                  <a
                    data-element-id="model-settings-system-instruction-help-link"
                    className="text-xs hover:underline text-blue-500"
                    target="_blank"
                    rel="noreferrer noopener"
                    href={
                      links?.initialSystemInstructionGuide ||
                      "/guide/initial-system-instruction"
                    }
                  >
                    <Trans id="zwWKhA" />
                    {" →"}
                  </a>
                </div>
                <textarea
                  data-element-id="new-system-instruction"
                  placeholder={i18n._({
                    id: "rHUldn",
                  })}
                  className="mt-2 block w-full rounded-md border-0 py-1.5 ps-3 pe-10 text-gray-900 ring-1 ring-inset ring-gray-300 dark:ring-gray-500 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-800 dark:text-white disabled:text-gray-500"
                  value={y}
                  rows={3}
                  onChange={(e) => k(e.target.value)}
                  onKeyDown={(e) => {
                    if ("Enter" === e.key && (e.metaKey || e.ctrlKey)) {
                      T();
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
            {P ? (
              <div>
                <button
                  data-element-id="model-settings-advanced-toggle-button"
                  onClick={() => L((e) => !e)}
                  className="text-blue-500 font-semibold cursor-pointer hover:underline"
                >
                  {S ? "⏷" : "⏵"} <Trans id="mGLgVd" />
                </button>
                {S ? (
                  <div className="mt-2">
                    <ModelParametersEditor
                      modelParameters={modelParameters2}
                      onPatchModelParameters={(e) =>
                        setModelParameters2((t) => ({
                          ...t,
                          ...e,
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
            <button
              data-element-id="save-model-settings-button"
              onClick={() => {
                T();
                setOpen(false);
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md shadow-sm text-white bg-blue-600 hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-1"
            >
              <CheckIcon className="w-4 h-4" />
              <span>
                <Trans id="5zTU9p" />
              </span>
            </button>
            <button
              data-element-id="model-settings-cancel-button"
              onClick={() => {
                setModel2(p);
                k(systemMessage);
                setModelParameters2(modelParameters);
                setEnabled(streaming);
                setOpen(false);
              }}
              className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-gray-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-400 disabled:cursor-default transition-colors whitespace-nowrap space-x-1 dark:text-gray-200"
            >
              <Trans id="dEgA5A" />
            </button>
          </div>
        </div>
      </div>
    </AppDialog>
  );
}
