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
import { Button } from "../components/ui/Button.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { RingSelect } from "../components/common/RingSelect.jsx";
import { LinkButton } from "../components/common/LinkButton.jsx";
import { HintBlock } from "../components/common/HintBlock.jsx";
import { RangeInput } from "../components/common/RangeInput.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Text } from "../components/ui/Text.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
LabeledToggleSwitchApiImport;
let items = [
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
items.forEach((item, index) => {
  items[item.value] = index;
});
let items2 = [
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
let items3 = [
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
let text =
  "antialiased font-semibold flex items-center gap-x-2 sm:flex-nowrap flex-wrap";
function ModelParametersEditor({
  modelParameters = {},
  onPatchModelParameters = () => {},
  supportedParameters = [],
  allowCustomParams = false,
  readOnly,
}) {
  let { i18n, _: _ } = useLingui(),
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
    value = React.useMemo(
      () => new Set(getToolNames(supportedParameters)),
      [supportedParameters],
    ),
    value2 = React.useMemo(
      () =>
        Object.fromEntries(
          supportedParameters
            .filter(
              (supportedParameter) => "object" == typeof supportedParameter,
            )
            .map((item) => [item.name, item]),
        ),
      [supportedParameters],
    ),
    items4 = React.useMemo(
      () =>
        value2.reasoningEffort?.options
          ? items3.filter((item) =>
              value2.reasoningEffort.options.includes(item.value),
            )
          : items3,
      [value2],
    ),
    isMissing =
      !reasoningEffort || items4.some((item) => item.value === reasoningEffort);
  return (
    <fieldset disabled={readOnly} className="space-y-4">
      {value.has("contextLimit") && (
        <div>
          <div className={text}>
            <span>
              <Trans id="7ki9Qg" />{" "}
              {0 === Number(contextLimit)
                ? _({
                    id: "kS_gaE",
                  })
                : contextLimit}
            </span>
            {readOnly ? null : (
              <Button
                data-element-id="model-settings-context-limit-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    contextLimit: defaultModelParameters.contextLimit,
                  })
                }
                antialiased
                className="text-blue-600 hover:underline dark:text-blue-500"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" />)
              </Button>
            )}
          </div>
          <Stack
            textSize="xs"
            className="text-slate-600 dark:text-slate-400"
            mt="1"
            mb="2"
          >
            <Trans id="k2UV77" />
          </Stack>
          <RingSelect
            data-element-id="context-limit-select"
            value={contextLimit}
            onChange={(event) =>
              onPatchModelParameters({
                contextLimit: Number(event.target.value),
              })
            }
          >
            {Array.from(Array(101).keys()).map((item) => (
              <option value={item} key={item}>
                {0 === item ? (
                  <Trans id="98vSRA" />
                ) : (
                  <Trans
                    id="rt-E3q"
                    values={{
                      i: item,
                    }}
                  />
                )}
              </option>
            ))}
          </RingSelect>
        </div>
      )}
      {value.has("temperature") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="r6Q6b1"
                values={{
                  0:
                    null === temperature
                      ? _({
                          id: "23umQ0",
                        })
                      : temperature,
                }}
              />
            </span>
            {readOnly ? null : null === temperature ? (
              <LinkButton
                data-element-id="model-settings-temperature-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: 1,
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-temperature-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: defaultModelParameters.temperature,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="ScdGLq" />
          </HintBlock>
          {null !== temperature && (
            <ReactJsxRuntime.Fragment>
              <RangeInput
                data-element-id="model-settings-temperature-input"
                type="range"
                value={temperature}
                min={value2.temperature?.min ?? 0}
                max={value2.temperature?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    temperature: parseFloat(event.target.value, 10),
                  })
                }
              />
              <Stack
                layout="row"
                align="center"
                justify="between"
                weight="semibold"
                className="text-slate-600 dark:text-slate-400"
              >
                <div>
                  <Trans id="6LWacs" />
                </div>
                <div>
                  <Trans id="proQUv" />
                </div>
                <div>
                  <Trans id="0xD_Jm" />
                </div>
              </Stack>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {value.has("presencePenalty") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="DtKN3n"
                values={{
                  0:
                    null === presencePenalty
                      ? _({
                          id: "23umQ0",
                        })
                      : presencePenalty,
                }}
              />
            </span>
            {readOnly ? null : null === presencePenalty ? (
              <LinkButton
                data-element-id="model-settings-presence-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: 0,
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-presence-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: defaultModelParameters.presencePenalty,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="ED63fq" />
          </HintBlock>
          {null !== presencePenalty && (
            <ReactJsxRuntime.Fragment>
              <RangeInput
                data-element-id="model-settings-presence-penalty-input"
                type="range"
                value={presencePenalty}
                min={value2.presencePenalty?.min ?? 0}
                max={value2.presencePenalty?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    presencePenalty: parseFloat(event.target.value, 10),
                  })
                }
              />
              <Stack
                layout="row"
                align="center"
                justify="between"
                weight="semibold"
                className="text-slate-600 dark:text-slate-400"
              >
                <div>
                  <Trans id="kJygHz" />
                </div>
                <div>
                  <Trans id="9ElpTL" />
                </div>
              </Stack>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {value.has("frequencyPenalty") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="CHoLVk"
                values={{
                  0:
                    null === frequencyPenalty
                      ? _({
                          id: "23umQ0",
                        })
                      : frequencyPenalty,
                }}
              />
            </span>
            {readOnly ? null : null === frequencyPenalty ? (
              <LinkButton
                data-element-id="model-settings-frequency-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: 0,
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-frequency-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: defaultModelParameters.frequencyPenalty,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="lIWqIu" />
          </HintBlock>
          {null !== frequencyPenalty && (
            <ReactJsxRuntime.Fragment>
              <RangeInput
                data-element-id="model-settings-frequency-penalty-input"
                type="range"
                value={frequencyPenalty}
                min={value2.frequencyPenalty?.min ?? 0}
                max={value2.frequencyPenalty?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    frequencyPenalty: parseFloat(event.target.value, 10),
                  })
                }
              />
              <Stack
                layout="row"
                align="center"
                justify="between"
                weight="semibold"
                className="text-slate-600 dark:text-slate-400"
              >
                <div>
                  <Trans id="kJygHz" />
                </div>
                <div>
                  <Trans id="ypjVz9" />
                </div>
              </Stack>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {value.has("topP") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="fvdi5P"
                values={{
                  0:
                    null === topP
                      ? _({
                          id: "23umQ0",
                        })
                      : topP,
                }}
              />
            </span>
            {readOnly ? null : null === topP ? (
              <LinkButton
                data-element-id="model-settings-top-p-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: 1,
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-top-p-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: defaultModelParameters.topP,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="p1aRIt" />
          </HintBlock>
          {null !== topP && (
            <ReactJsxRuntime.Fragment>
              <RangeInput
                data-element-id="model-settings-top-p-input"
                type="range"
                value={topP}
                min={value2.topP?.min ?? 0}
                max={value2.topP?.max ?? 1}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    topP: parseFloat(event.target.value, 10),
                  })
                }
              />
              <Stack
                layout="row"
                align="center"
                justify="between"
                weight="semibold"
                className="text-slate-600 dark:text-slate-400"
              >
                <div>
                  <Trans id="6LWacs" />
                </div>
                <div>
                  <Trans id="0xD_Jm" />
                </div>
              </Stack>
            </ReactJsxRuntime.Fragment>
          )}
        </div>
      )}
      {value.has("topK") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="VhAZmC"
                values={{
                  0:
                    null === topK
                      ? _({
                          id: "23umQ0",
                        })
                      : topK,
                }}
              />
            </span>
            {readOnly ? null : null === topK ? (
              <LinkButton
                data-element-id="model-settings-top-k-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: "5",
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-top-k-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: defaultModelParameters.topK,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="FjIVLO" />
          </HintBlock>
          {null !== topK && (
            <input
              data-element-id="model-settings-top-k-input"
              type="number"
              className="mt-2 block w-full rounded-lg border-0 py-2 px-3 text-gray-900 ring-1 ring-inset ring-slate-200 dark:ring-white/20 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-700 dark:text-white disabled:text-slate-600 dark:text-slate-400"
              value={topK}
              min={value2.topK?.min ?? 0}
              max={value2.topK?.max}
              step={1}
              onChange={(event) =>
                onPatchModelParameters({
                  topK: event.target.value,
                })
              }
              placeholder="5"
            />
          )}
        </div>
      )}
      {value.has("maxTokens") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="YUSYqz"
                values={{
                  0:
                    null === maxTokens
                      ? _({
                          id: "23umQ0",
                        })
                      : maxTokens,
                }}
              />
            </span>
            {readOnly ? null : null === maxTokens ? (
              <LinkButton
                data-element-id="model-settings-max-tokens-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: "1000",
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-max-tokens-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: defaultModelParameters.maxTokens,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="LSy-DK" />
          </HintBlock>
          {null !== maxTokens && (
            <input
              data-element-id="model-settings-max-tokens-input"
              type="number"
              className="mt-2 block w-full rounded-lg border-0 py-2 px-3 text-gray-900 ring-1 ring-inset ring-slate-200 dark:ring-white/20 focus:ring-2 focus:ring-blue-600 sm:text-sm sm:leading-6 dark:bg-zinc-700 dark:text-white disabled:text-slate-600 dark:text-slate-400"
              value={maxTokens}
              min={value2.maxTokens?.min ?? 0}
              max={value2.maxTokens?.max}
              onChange={(event) =>
                onPatchModelParameters({
                  maxTokens: event.target.value,
                })
              }
              placeholder="1000"
            />
          )}
        </div>
      )}
      {value.has("safetySettings") && (
        <div>
          <div className={text}>
            <span className=" align-middle">
              <Trans id="COlLrc" />{" "}
              {_(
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
                    safetySettings: items2.reduce(
                      (accumulator, item) => ({
                        ...accumulator,
                        [item.name]: item.defaultValue,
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
          <HintBlock>
            <Trans id="ArkuA2" />
          </HintBlock>
          {null !== safetySettings && (
            <div className="border-s border-slate-200 dark:border-slate-700 ps-4 mt-4 flex flex-col gap-y-4">
              {items2.map((item) => (
                <FieldLabel layout="block" key={item.name}>
                  <Stack
                    data-element-id="model-settings-safety-category-item"
                    data-element-key={item.name}
                    layout="row"
                    align="center"
                  >
                    <Text as="p" className="min-w-[120px]" tone="strong">
                      {i18n._(item.label)}
                    </Text>
                    <RangeInput
                      data-element-id="model-settings-safety-category-input"
                      type="range"
                      min={0}
                      max={3}
                      step={1}
                      value={items[safetySettings?.[item.name]]}
                      onChange={(event) => {
                        onPatchModelParameters({
                          safetySettings: {
                            ...safetySettings,
                            [item.name]: items[event.target.value].value,
                          },
                        });
                      }}
                    />
                  </Stack>
                  <Stack layout="row" align="center">
                    <p className="min-w-[120px]" />
                    <Stack
                      fullWidth
                      layout="grid"
                      columns="6"
                      weight="semibold"
                      className="text-slate-600 dark:text-slate-400"
                      textSize="xs"
                    >
                      {items.map((item2, index) => (
                        <div
                          className={joinClassNames(
                            "text-center min-w-0 col-span-2",
                            0 === index && "!text-start !col-span-1",
                            index === items.length - 1 &&
                              "!text-end !col-span-1",
                          )}
                          key={item2.label}
                        >
                          {i18n._(item2.labelMsg)}
                        </div>
                      ))}
                    </Stack>
                  </Stack>
                </FieldLabel>
              ))}
            </div>
          )}
        </div>
      )}
      {value.has("promptCachingEnabled") && (
        <div>
          <div className={text}>
            <span>
              <Trans id="g0_9nA" />
            </span>
            <ConfigurableToggleSwitch
              data-element-id="model-settings-prompt-caching-toggle"
              size="small"
              enabled={!!promptCachingEnabled}
              setEnabled={(value3) =>
                onPatchModelParameters({
                  promptCachingEnabled: value3,
                })
              }
            />
          </div>
          <HintBlock>
            <Trans id="eVwtTb" />
          </HintBlock>
          {promptCachingEnabled ? (
            <Stack layout="column" gap="2">
              <SmallSlateCaption>
                <Trans id="4D6PdY" />
              </SmallSlateCaption>
              <RingSelect
                data-element-id="promt-caching-select"
                value={
                  "extended" === promptCachingEnabled ? "extended" : "standard"
                }
                onChange={(event) =>
                  onPatchModelParameters({
                    promptCachingEnabled: event.target.value,
                  })
                }
              >
                <option value="standard">
                  <Trans id="TJBHlP" />
                </option>
                <option value="extended">
                  <Trans id="HtEG00" />
                </option>
              </RingSelect>
            </Stack>
          ) : null}
        </div>
      )}
      {value.has("reasoningEffort") && items4.length ? (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="wdAQBn"
                values={{
                  0:
                    null === reasoningEffort ? (
                      _({
                        id: "23umQ0",
                      })
                    ) : (
                      <CapitalizedText>{reasoningEffort}</CapitalizedText>
                    ),
                }}
              />
            </span>
            {readOnly ? null : null === reasoningEffort ? (
              <LinkButton
                data-element-id="model-settings-reasoning-effort-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: "medium",
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-reasoning-effort-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: defaultModelParameters.reasoningEffort,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="ZRNIoK" />
          </HintBlock>
          {null !== reasoningEffort && (
            <RingSelect
              data-element-id="model-settings-reasoning-effort-select"
              value={reasoningEffort}
              onChange={(event) =>
                onPatchModelParameters({
                  reasoningEffort: event.target.value,
                })
              }
            >
              {isMissing ? null : (
                <option value={reasoningEffort}>
                  {reasoningEffort} <Trans id="leFaL_" />
                </option>
              )}
              {items4.map((item) => (
                <option value={item.value} key={item.value}>
                  {i18n._(item.label)}
                </option>
              ))}
            </RingSelect>
          )}
        </div>
      ) : null}
      {value.has("imageSize") && (
        <div>
          <div className={text}>
            <span>
              <Trans
                id="eKU-46"
                values={{
                  0:
                    null === imageSize
                      ? _({
                          id: "23umQ0",
                        })
                      : imageSize,
                }}
              />
            </span>
            {readOnly ? null : null === imageSize ? (
              <LinkButton
                data-element-id="model-settings-image-size-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: "1K",
                  })
                }
              >
                (<Trans id="o-XJ9D" />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-image-size-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: defaultModelParameters.imageSize,
                  })
                }
              >
                (<Trans id="L-rMC9" />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans id="nT5uCQ" />
          </HintBlock>
          {null !== imageSize && (
            <RingSelect
              data-element-id="model-settings-image-size-select"
              value={imageSize}
              onChange={(event) =>
                onPatchModelParameters({
                  imageSize: event.target.value,
                })
              }
            >
              {(value2.imageSize?.options || ["1K", "2K", "4K"]).map((item) => (
                <option value={item} key={item}>
                  {item}
                </option>
              ))}
            </RingSelect>
          )}
        </div>
      )}
      {allowCustomParams ? (
        <div>
          <div className={text}>
            <span>
              <Trans id="3NliSw" />
            </span>
            <ConfigurableToggleSwitch
              data-element-id="model-settings-extra-params-toggle"
              size="small"
              enabled={extraModelParamsEnabled}
              setEnabled={(value3) =>
                onPatchModelParameters({
                  extraModelParamsEnabled: value3,
                })
              }
            />
          </div>
          <HintBlock>
            <Trans id="C_OtZE" />
          </HintBlock>
          {extraModelParamsEnabled ? (
            <div>
              <HintBlock>
                <Trans id="lNYNhx" />
              </HintBlock>
              <JsonEditorTextareaView
                jsonObjectOnly={true}
                defaultValue={extraModelParamsJSON || "{}"}
                onChange={(event) =>
                  onPatchModelParameters({
                    extraModelParamsJSON: event,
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
