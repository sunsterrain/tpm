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
export function ModelSettingsOverrideGlobalToggleView({
  modelInfo,
  modelSettings,
  onUpdate,
  overrideGlobalParamsMessage,
}) {
  let { _: d } = useLingui(),
    [enabled, setEnabled] = React.useState(
      modelSettings?.overrideGlobalParams ?? false,
    ),
    [modelParameters, setModelParameters] = React.useReducer(
      (e, t) => ({
        ...e,
        ...t,
      }),
      {
        ...defaultModelParameters,
        streaming: true,
        systemMessage: defaultSystemPrompt,
        ...modelSettings?.modelParameters,
      },
    ),
    m = useIsFirstRender();
  return (React.useEffect(() => {
    if (m) return;
    let e = setTimeout(() => {
      onUpdate({
        modelParameters,
        overrideGlobalParams: enabled,
      });
    }, 100);
    return () => {
      clearTimeout(e);
    };
  }, [modelParameters, enabled]),
  modelInfo) ? (
    <div className="text-sm">
      <div>
        <ConfigurableToggleSwitch
          data-element-id="model-settings-override-global-toggle"
          label={overrideGlobalParamsMessage || <Trans id="ulC6II" />}
          labelOrder="last"
          enabled={enabled}
          setEnabled={(e) => setEnabled(e)}
        />
      </div>
      <div
        className={joinClassNames(
          "mt-6 space-y-4",
          !enabled && "opacity-30 pointer-events-none",
        )}
      >
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between flex-wrap">
            <div className="flex items-center antialiased text-sm font-semibold gap-2 text-slate-900 leading-5 dark:text-white">
              <Trans id="WUMeSt" />{" "}
              <button
                data-element-id="model-settings-system-instruction-reset-button"
                onClick={() =>
                  setModelParameters({
                    systemMessage: defaultSystemPrompt,
                  })
                }
                className="text-blue-600 dark:text-blue-500 hover:underline text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            </div>
          </div>
          <textarea
            data-element-id="new-system-instruction"
            placeholder={d({
              id: "rHUldn",
            })}
            className="disabled:text-neutral-400 disabled:bg-gray-200 dark:disabled:bg-gray-700 dark:disabled:opacity-50 dark:disabled:text-neutral-500 border-none w-full focus:ring-2 focus:ring-blue-600 bg-slate-100 dark:bg-slate-950 rounded-xl p-2.5 text-slate-900 dark:text-white dark:placeholder:text-slate-400 placeholder:text-slate-600 text-base sm:text-sm font-normal leading-normal"
            value={modelParameters.systemMessage}
            onChange={(e) =>
              setModelParameters({
                systemMessage: e.target.value,
              })
            }
            rows={3}
          />
        </div>
        <ConfigurableToggleSwitch
          data-element-id="model-settings-streaming-toggle"
          labelOrder="last"
          label={d({
            id: "c7CCr7",
          })}
          description={d({
            id: "bW1s55",
          })}
          enabled={modelParameters.streaming}
          setEnabled={(e) =>
            setModelParameters({
              streaming: e,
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
      </div>
    </div>
  ) : null;
}
