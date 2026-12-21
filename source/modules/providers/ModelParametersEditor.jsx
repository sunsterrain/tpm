import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ChatUtilitiesApi as ChatUtilitiesApiImport } from "../ChatUtilities.jsx";
import { defaultModelParameters, joinClassNames } from "../ChatUtilities.jsx";
import { LabeledToggleSwitchApi as LabeledToggleSwitchApiImport } from "../ui/LabeledToggleSwitch.jsx";
import { getToolNames } from "./OpenAIChatCompletionsAdapter.jsx";
var ChatUtilitiesApi = ChatUtilitiesApiImport;
import { JsonEditorTextareaView } from "./ModelParametersEditorParts/JsonEditorTextareaView.jsx";
LabeledToggleSwitchApiImport;
let d = [
  {
    label: "none",
    labelMsg: {
      id: "rx-A3z",
    },
    value: "BLOCK_NONE",
  },
  {
    label: "few",
    labelMsg: {
      id: "CqwVKx",
    },
    value: "BLOCK_ONLY_HIGH",
  },
  {
    label: "some",
    labelMsg: {
      id: "nkDDjy",
    },
    value: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: "most",
    labelMsg: {
      id: "4_Hpmq",
    },
    value: "BLOCK_LOW_AND_ABOVE",
  },
];
d.forEach((e, t) => {
  d[e.value] = t;
});
let o = [
  {
    label: {
      id: "EyQMHI",
    },
    name: "HARM_CATEGORY_HARASSMENT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "LoVB_U",
    },
    name: "HARM_CATEGORY_HATE_SPEECH",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "xwwTVi",
    },
    name: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "-xHY_f",
    },
    name: "HARM_CATEGORY_DANGEROUS_CONTENT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "LkEYm3",
    },
    name: "HARM_CATEGORY_CIVIC_INTEGRITY",
    defaultValue: "BLOCK_NONE",
  },
];
let c = [
  {
    label: {
      id: "EdQY6l",
    },
    value: "none",
  },
  {
    label: {
      id: "8GG-Pa",
    },
    value: "minimal",
  },
  {
    label: {
      id: "nTWWCZ",
    },
    value: "low",
  },
  {
    label: {
      id: "agPptk",
    },
    value: "medium",
  },
  {
    label: {
      id: "yx_fMc",
    },
    value: "high",
  },
  {
    label: {
      id: "3Ski8l",
    },
    value: "xhigh",
  },
  {
    label: {
      id: "CK1KXz",
    },
    value: "max",
  },
];
let u =
  "antialiased font-semibold flex items-center gap-x-2 sm:flex-nowrap flex-wrap";
function ModelParametersEditor({
  modelParameters = {},
  onPatchModelParameters = () => {},
  supportedParameters = [],
  allowCustomParams = false,
  readOnly,
}) {
  let { i18n, _: p } = useLingui(),
    {
      temperature,
      presencePenalty,
      frequencyPenalty,
      topP,
      topK,
      maxTokens,
      safetySettings,
      reasoningEffort,
      promptCachingEnabled,
      contextLimit,
      extraModelParamsEnabled,
      extraModelParamsJSON,
      imageSize,
    } = modelParameters,
    T = React.useMemo(
      () => new Set(getToolNames(supportedParameters)),
      [supportedParameters],
    ),
    A = React.useMemo(
      () =>
        Object.fromEntries(
          supportedParameters
            .filter((e) => "object" == typeof e)
            .map((e) => [e.name, e]),
        ),
      [supportedParameters],
    ),
    S = React.useMemo(
      () =>
        A.reasoningEffort?.options
          ? c.filter((e) => A.reasoningEffort.options.includes(e.value))
          : c,
      [A],
    ),
    P = !reasoningEffort || S.some((e) => e.value === reasoningEffort);
  return (
    <fieldset disabled={readOnly} className="space-y-4">
      {T.has("contextLimit") && (
        <div>
          <div className={u}>
            <span>
              <Trans id="7ki9Qg" />{" "}
              {0 === Number(contextLimit)
                ? p({
                    id: "kS_gaE",
                  })
                : contextLimit}
            </span>
            {readOnly ? null : (
              <button
                data-element-id="model-settings-context-limit-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    contextLimit: defaultModelParameters.contextLimit,
                  })
                }
                className="antialiased text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 mt-1 mb-2">
            <Trans id="k2UV77" />
          </div>
          <select
            data-element-id="context-limit-select"
            className="block w-full rounded-lg border-0 py-2 ps-3 pe-10 text-slate-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-slate-200 dark:ring-white/20 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
            value={contextLimit}
            onChange={(e) =>
              onPatchModelParameters({
                contextLimit: Number(e.target.value),
              })
            }
          >
            {Array.from(Array(101).keys()).map((e) => (
              <option value={e} key={e}>
                {0 === e ? (
                  <Trans id="98vSRA" />
                ) : (
                  <Trans
                    id="rt-E3q"
                    values={{
                      i: e,
                    }}
                  />
                )}
              </option>
            ))}
          </select>
        </div>
      )}
      {T.has("temperature") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="r6Q6b1"
                values={{
                  0:
                    null === temperature
                      ? p({
                          id: "23umQ0",
                        })
                      : temperature,
                }}
              />
            </span>
            {readOnly ? null : null === temperature ? (
              <button
                data-element-id="model-settings-temperature-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: 1,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-temperature-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: defaultModelParameters.temperature,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="ScdGLq" />
          </div>
          {null !== temperature && (
            <ReactJsxRuntime.Fragment>
              <input
                data-element-id="model-settings-temperature-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                value={temperature}
                min={A.temperature?.min ?? 0}
                max={A.temperature?.max ?? 2}
                step={0.01}
                onChange={(e) =>
                  onPatchModelParameters({
                    temperature: parseFloat(e.target.value, 10),
                  })
                }
              />
              <div className="flex items-center justify-between font-semibold text-slate-600 dark:text-slate-400">
                <div>
                  <Trans id="6LWacs" />
                </div>
                <div>
                  <Trans id="proQUv" />
                </div>
                <div>
                  <Trans id="0xD_Jm" />
                </div>
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {T.has("presencePenalty") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="DtKN3n"
                values={{
                  0:
                    null === presencePenalty
                      ? p({
                          id: "23umQ0",
                        })
                      : presencePenalty,
                }}
              />
            </span>
            {readOnly ? null : null === presencePenalty ? (
              <button
                data-element-id="model-settings-presence-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: 0,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-presence-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: defaultModelParameters.presencePenalty,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="ED63fq" />
          </div>
          {null !== presencePenalty && (
            <ReactJsxRuntime.Fragment>
              <input
                data-element-id="model-settings-presence-penalty-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                value={presencePenalty}
                min={A.presencePenalty?.min ?? 0}
                max={A.presencePenalty?.max ?? 2}
                step={0.01}
                onChange={(e) =>
                  onPatchModelParameters({
                    presencePenalty: parseFloat(e.target.value, 10),
                  })
                }
              />
              <div className="flex items-center justify-between font-semibold text-slate-600 dark:text-slate-400">
                <div>
                  <Trans id="kJygHz" />
                </div>
                <div>
                  <Trans id="9ElpTL" />
                </div>
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {T.has("frequencyPenalty") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="CHoLVk"
                values={{
                  0:
                    null === frequencyPenalty
                      ? p({
                          id: "23umQ0",
                        })
                      : frequencyPenalty,
                }}
              />
            </span>
            {readOnly ? null : null === frequencyPenalty ? (
              <button
                data-element-id="model-settings-frequency-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: 0,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-frequency-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: defaultModelParameters.frequencyPenalty,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="lIWqIu" />
          </div>
          {null !== frequencyPenalty && (
            <ReactJsxRuntime.Fragment>
              <input
                data-element-id="model-settings-frequency-penalty-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                value={frequencyPenalty}
                min={A.frequencyPenalty?.min ?? 0}
                max={A.frequencyPenalty?.max ?? 2}
                step={0.01}
                onChange={(e) =>
                  onPatchModelParameters({
                    frequencyPenalty: parseFloat(e.target.value, 10),
                  })
                }
              />
              <div className="flex items-center justify-between font-semibold text-slate-600 dark:text-slate-400">
                <div>
                  <Trans id="kJygHz" />
                </div>
                <div>
                  <Trans id="ypjVz9" />
                </div>
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {T.has("topP") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="fvdi5P"
                values={{
                  0:
                    null === topP
                      ? p({
                          id: "23umQ0",
                        })
                      : topP,
                }}
              />
            </span>
            {readOnly ? null : null === topP ? (
              <button
                data-element-id="model-settings-top-p-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: 1,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-top-p-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: defaultModelParameters.topP,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="p1aRIt" />
          </div>
          {null !== topP && (
            <ReactJsxRuntime.Fragment>
              <input
                data-element-id="model-settings-top-p-input"
                type="range"
                className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                value={topP}
                min={A.topP?.min ?? 0}
                max={A.topP?.max ?? 1}
                step={0.01}
                onChange={(e) =>
                  onPatchModelParameters({
                    topP: parseFloat(e.target.value, 10),
                  })
                }
              />
              <div className="flex items-center justify-between font-semibold text-slate-600 dark:text-slate-400">
                <div>
                  <Trans id="6LWacs" />
                </div>
                <div>
                  <Trans id="0xD_Jm" />
                </div>
              </div>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {T.has("topK") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="VhAZmC"
                values={{
                  0:
                    null === topK
                      ? p({
                          id: "23umQ0",
                        })
                      : topK,
                }}
              />
            </span>
            {readOnly ? null : null === topK ? (
              <button
                data-element-id="model-settings-top-k-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: "5",
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-top-k-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: defaultModelParameters.topK,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="FjIVLO" />
          </div>
          {null !== topK && (
            <input
              data-element-id="model-settings-top-k-input"
              type="number"
              className="mt-2 block w-full rounded-lg border-0 py-2 px-3 text-gray-900 ring-1 ring-inset ring-slate-200 dark:ring-white/20 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-700 dark:text-white disabled:text-slate-600 dark:text-slate-400"
              value={topK}
              min={A.topK?.min ?? 0}
              max={A.topK?.max}
              step={1}
              onChange={(e) =>
                onPatchModelParameters({
                  topK: e.target.value,
                })
              }
              placeholder="5"
            />
          )}
        </div>
      )}
      {T.has("maxTokens") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="YUSYqz"
                values={{
                  0:
                    null === maxTokens
                      ? p({
                          id: "23umQ0",
                        })
                      : maxTokens,
                }}
              />
            </span>
            {readOnly ? null : null === maxTokens ? (
              <button
                data-element-id="model-settings-max-tokens-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: "1000",
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-max-tokens-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: defaultModelParameters.maxTokens,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="LSy-DK" />
          </div>
          {null !== maxTokens && (
            <input
              data-element-id="model-settings-max-tokens-input"
              type="number"
              className="mt-2 block w-full rounded-lg border-0 py-2 px-3 text-gray-900 ring-1 ring-inset ring-slate-200 dark:ring-white/20 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-700 dark:text-white disabled:text-slate-600 dark:text-slate-400"
              value={maxTokens}
              min={A.maxTokens?.min ?? 0}
              max={A.maxTokens?.max}
              onChange={(e) =>
                onPatchModelParameters({
                  maxTokens: e.target.value,
                })
              }
              placeholder="1000"
            />
          )}
        </div>
      )}
      {T.has("safetySettings") && (
        <div>
          <div className={u}>
            <span className=" align-middle">
              <Trans id="COlLrc" />{" "}
              {p(
                null === safetySettings
                  ? {
                      id: "23umQ0",
                    }
                  : {
                      id: "8Tg_JR",
                    },
              )}
            </span>
            {readOnly ? null : null === safetySettings ? (
              <button
                data-element-id="model-settings-safety-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    safetySettings: o.reduce(
                      (e, t) => ({
                        ...e,
                        [t.name]: t.defaultValue,
                      }),
                      {},
                    ),
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs align-middle"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-safety-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    safetySettings: defaultModelParameters.safetySettings,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs align-middle"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="ArkuA2" />
          </div>
          {null !== safetySettings && (
            <div className="border-s border-slate-200 dark:border-slate-700 ps-4 mt-4 flex flex-col gap-y-4">
              {o.map((e) => (
                <label className="block" key={e.name}>
                  <div
                    data-element-id="model-settings-safety-category-item"
                    data-element-key={e.name}
                    className="flex items-center"
                  >
                    <p className="min-w-[120px] text-slate-900 dark:text-white">
                      {i18n._(e.label)}
                    </p>
                    <input
                      data-element-id="model-settings-safety-category-input"
                      type="range"
                      className="transparent h-1.5 w-full cursor-pointer appearance-none rounded-lg border-transparent bg-neutral-200"
                      min={0}
                      max={3}
                      step={1}
                      value={d[safetySettings?.[e.name]]}
                      onChange={(t) => {
                        onPatchModelParameters({
                          safetySettings: {
                            ...safetySettings,
                            [e.name]: d[t.target.value].value,
                          },
                        });
                      }}
                    />
                  </div>
                  <div className="flex items-center">
                    <p className="min-w-[120px]" />
                    <div className="w-full grid grid-cols-6 font-semibold text-slate-600 dark:text-slate-400 text-xs">
                      {d.map((e, a) => (
                        <div
                          className={joinClassNames(
                            "text-center min-w-0 col-span-2",
                            0 === a && "!text-start !col-span-1",
                            a === d.length - 1 && "!text-end !col-span-1",
                          )}
                          key={e.label}
                        >
                          {i18n._(e.labelMsg)}
                        </div>
                      ))}
                    </div>
                  </div>
                </label>
              ))}
            </div>
          )}
        </div>
      )}
      {T.has("promptCachingEnabled") && (
        <div>
          <div className={u}>
            <span>
              <Trans id="g0_9nA" />
            </span>
            <ConfigurableToggleSwitch
              data-element-id="model-settings-prompt-caching-toggle"
              size="small"
              enabled={!!promptCachingEnabled}
              setEnabled={(e) =>
                onPatchModelParameters({
                  promptCachingEnabled: e,
                })
              }
            />
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="eVwtTb" />
          </div>
          {promptCachingEnabled ? (
            <div className="flex flex-col gap-2">
              <div className="text-xs text-slate-600 dark:text-slate-400">
                <Trans id="4D6PdY" />
              </div>
              <select
                data-element-id="promt-caching-select"
                className="block w-full rounded-lg border-0 py-2 ps-3 pe-10 text-slate-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-slate-200 dark:ring-white/20 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
                value={
                  "extended" === promptCachingEnabled ? "extended" : "standard"
                }
                onChange={(e) =>
                  onPatchModelParameters({
                    promptCachingEnabled: e.target.value,
                  })
                }
              >
                <option value="standard">
                  <Trans id="TJBHlP" />
                </option>
                <option value="extended">
                  <Trans id="HtEG00" />
                </option>
              </select>
            </div>
          ) : null}
        </div>
      )}
      {T.has("reasoningEffort") && S.length ? (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="wdAQBn"
                values={{
                  0:
                    null === reasoningEffort ? (
                      p({
                        id: "23umQ0",
                      })
                    ) : (
                      <span className="capitalize">{reasoningEffort}</span>
                    ),
                }}
              />
            </span>
            {readOnly ? null : null === reasoningEffort ? (
              <button
                data-element-id="model-settings-reasoning-effort-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: "medium",
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-reasoning-effort-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: defaultModelParameters.reasoningEffort,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="ZRNIoK" />
          </div>
          {null !== reasoningEffort && (
            <select
              data-element-id="model-settings-reasoning-effort-select"
              className="block w-full rounded-lg border-0 py-2 ps-3 pe-10 text-slate-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-slate-200 dark:ring-white/20 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              value={reasoningEffort}
              onChange={(e) =>
                onPatchModelParameters({
                  reasoningEffort: e.target.value,
                })
              }
            >
              {P ? null : (
                <option value={reasoningEffort}>
                  {reasoningEffort} <Trans id="leFaL_" />
                </option>
              )}
              {S.map((e) => (
                <option value={e.value} key={e.value}>
                  {i18n._(e.label)}
                </option>
              ))}
            </select>
          )}
        </div>
      ) : null}
      {T.has("imageSize") && (
        <div>
          <div className={u}>
            <span>
              <Trans
                id="eKU-46"
                values={{
                  0:
                    null === imageSize
                      ? p({
                          id: "23umQ0",
                        })
                      : imageSize,
                }}
              />
            </span>
            {readOnly ? null : null === imageSize ? (
              <button
                data-element-id="model-settings-image-size-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: "1K",
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="o-XJ9D" />)
              </button>
            ) : (
              <button
                data-element-id="model-settings-image-size-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: defaultModelParameters.imageSize,
                  })
                }
                className="text-blue-600 hover:underline dark:text-blue-500 font-semibold text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            )}
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="nT5uCQ" />
          </div>
          {null !== imageSize && (
            <select
              data-element-id="model-settings-image-size-select"
              className="block w-full rounded-lg border-0 py-2 ps-3 pe-10 text-slate-900 dark:text-white dark:bg-zinc-800 ring-1 ring-inset ring-slate-200 dark:ring-white/20 dark:focus:ring-blue-500 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6"
              value={imageSize}
              onChange={(e) =>
                onPatchModelParameters({
                  imageSize: e.target.value,
                })
              }
            >
              {(A.imageSize?.options || ["1K", "2K", "4K"]).map((e) => (
                <option value={e} key={e}>
                  {e}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
      {allowCustomParams ? (
        <div>
          <div className={u}>
            <span>
              <Trans id="3NliSw" />
            </span>
            <ConfigurableToggleSwitch
              data-element-id="model-settings-extra-params-toggle"
              size="small"
              enabled={extraModelParamsEnabled}
              setEnabled={(e) =>
                onPatchModelParameters({
                  extraModelParamsEnabled: e,
                })
              }
            />
          </div>
          <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
            <Trans id="C_OtZE" />
          </div>
          {extraModelParamsEnabled ? (
            <div>
              <div className="text-xs text-slate-600 dark:text-slate-400 my-1">
                <Trans id="lNYNhx" />
              </div>
              <JsonEditorTextareaView
                jsonObjectOnly={true}
                defaultValue={extraModelParamsJSON || "{}"}
                onChange={(e) =>
                  onPatchModelParameters({
                    extraModelParamsJSON: e,
                  })
                }
              />
            </div>
          ) : null}
        </div>
      ) : null}
    </fieldset>
  );
}
export { ChatUtilitiesApi };
export { ModelParametersEditor };
