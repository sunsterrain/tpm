import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { useDefaultModel, ChatUtilitiesApi, useDefaultSystemMessage, useStreaming, DefaultModelParametersHookApi, ChatRuntimeContextApi, InstalledModelsHookApi, LinguiReact, ModelSelectorApi, LinguiCore, ConfirmationButtonApi, ThemedButtonApi, ConfigurableToggleSwitchApi, ModelParametersEditorApi } from "../Models.jsx";
import * as React from "react";
export function NewSystemInstructionView() {
  let [defaultModel, setDefaultModel] = useDefaultModel(ChatUtilitiesApi.defaultModelId),
    [defaultSystemMessage, setDefaultSystemMessage] = useDefaultSystemMessage(ChatUtilitiesApi.defaultSystemPrompt),
    [streaming, setStreaming] = useStreaming(true),
    {
      defaultModelParameters,
      setDefaultModelParameters
    } = (0, DefaultModelParametersHookApi.f)(),
    [u, x] = (0, React.useState)(defaultSystemMessage),
    serverHostConfig = (0, ChatRuntimeContextApi.s)().serverHostConfig,
    f = (0, ChatUtilitiesApi.isChatFeatureEnabled)("systemMessage", serverHostConfig?.chatFeatures),
    j = (0, ChatUtilitiesApi.isChatFeatureEnabled)("modelParametersSettings", serverHostConfig?.chatFeatures),
    {
      installedModels
    } = (0, InstalledModelsHookApi.f)(),
    v = Array.isArray(defaultModel),
    y = v ? defaultModel[0] : defaultModel;
  return <div className={"flex flex-col gap-4"}>
      {[<div className={"flex flex-col gap-2"}>
          {[<p className={"flex items-center antialiased text-sm font-semibold gap-2 text-slate-900 leading-5 dark:text-white"}>
              {v ? <LinguiReact.O id={"r_OXi2"} /> : <LinguiReact.O id={"OtTlfU"} />}
            </p>, <div className={"max-w-md w-full"}>
              {<ModelSelectorApi.f model={y} setModel={t => {
          setDefaultModel(v ? [t, ...defaultModel.filter(e => e !== t)] : t);
        }} allModels={installedModels} />}
            </div>]}
        </div>, f ? <div className={"flex flex-col gap-2"}>
            {[<div className={"flex items-center justify-between flex-wrap"}>
                {[<div className={"flex items-center antialiased text-sm font-semibold gap-2 text-slate-900 leading-5 dark:text-white"}>
                    {[<LinguiReact.O id={"WUMeSt"} />, " ", <button data-element-id={"model-settings-system-instruction-reset-button"} onClick={() => x(ChatUtilitiesApi.defaultSystemPrompt)} className={"text-blue-600 dark:text-blue-500 hover:underline text-xs"}>
                        {["(", <LinguiReact.O id={"L-rMC9"} />, ")"]}
                      </button>]}
                  </div>, u !== defaultSystemMessage ? <div className={"text-xs text-orange-600 dark:text-orange-500"}>
                      {<LinguiReact.O id={"TKppIR"} />}
                    </div> : null]}
              </div>, <textarea data-element-id={"new-system-instruction"} placeholder={LinguiCore.f._({
        id: "rHUldn"
      })} className={"disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none w-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2.5 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base sm:text-sm font-normal leading-normal"} value={u} rows={3} onChange={e => x(e.target.value)} />, u !== defaultSystemMessage ? <div className={"flex items-center justify-end gap-2"}>
                  {[<ConfirmationButton data-element-id={"model-settings-system-instruction-revert-button"} onConfirmed={() => x(defaultSystemMessage)} className={"text-sm sm:text-base whitespace-nowrap antialiased h-10 px-4 rounded-xl bg-red-600 text-white hover:bg-red-600/80 active:bg-red-600/75 font-semibold"} confirmText={() => <span data-tooltip-id={"global"} data-tooltip-content={LinguiCore.f._({
          id: "GdhD7H"
        })}>
                          {<LinguiReact.O id={"Aqw8Kb"} />}
                        </span>}>
                      {<span>{<LinguiReact.O id={"3EbjfR"} />}</span>}
                    </ConfirmationButton>, <ThemedButton data-element-id={"model-settings-system-instruction-save-button"} onClick={() => setDefaultSystemMessage(u)} size={"size10"} theme={"slate"}>
                      {<LinguiReact.O id={"tfDRzk"} />}
                    </ThemedButton>]}
                </div> : null]}
          </div> : null, <ConfigurableToggleSwitch data-element-id={"model-settings-streaming-toggle"} labelOrder={"last"} label={LinguiCore.f._({
      id: "c7CCr7"
    })} description={LinguiCore.f._({
      id: "bW1s55"
    })} enabled={streaming} setEnabled={setStreaming} />, j ? <div className={"text-sm pb-6"}>
            {<ModelParametersEditorApi.f modelParameters={defaultModelParameters} onPatchModelParameters={e => setDefaultModelParameters(t => ({
        ...t,
        ...e
      }))} supportedParameters={ChatUtilitiesApi.parameterGroups.global} />}
          </div> : null]}
    </div>;
}
