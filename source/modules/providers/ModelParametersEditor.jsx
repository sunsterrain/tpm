import { ConfigurableToggleSwitch } from "../ui/ConfigurableToggleSwitch.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useMemo } from "react";
import { defaultModelParameters } from "../ChatUtilities.jsx";
import "../ui/LabeledToggleSwitch.jsx";
import { getToolNames } from "./OpenAIChatCompletionsAdapter.jsx";
import { JsonEditorTextarea } from "./ModelParametersEditorParts/JsonEditorTextarea.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { RangeSlider } from "../components/ui/RangeSlider.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
import { HintBlock } from "../components/common/HintBlock.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { SmallSlateCaption } from "../components/common/SmallSlateCaption.jsx";
import { CapitalizedText } from "../components/common/CapitalizedText.jsx";
import { ParameterField } from "../components/blocks/ParameterField.jsx";
import { TotalRow } from "../components/blocks/TotalRow.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Field } from "../components/ui/Field.jsx";
const items = [
  {
    label: "none",
    labelMsg: {
      id: "rx-A3z" /* Block none */,
    },
    value: "BLOCK_NONE",
  },
  {
    label: "few",
    labelMsg: {
      id: "CqwVKx" /* few */,
    },
    value: "BLOCK_ONLY_HIGH",
  },
  {
    label: "some",
    labelMsg: {
      id: "nkDDjy" /* some */,
    },
    value: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: "most",
    labelMsg: {
      id: "4_Hpmq" /* most */,
    },
    value: "BLOCK_LOW_AND_ABOVE",
  },
];
items.forEach((item, index) => {
  items[item.value] = index;
});
const SAFETY_CATEGORIES = [
  {
    label: {
      id: "EyQMHI" /* Harassment */,
    },
    name: "HARM_CATEGORY_HARASSMENT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "LoVB_U" /* Hate speech */,
    },
    name: "HARM_CATEGORY_HATE_SPEECH",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "xwwTVi" /* Sexually explicit */,
    },
    name: "HARM_CATEGORY_SEXUALLY_EXPLICIT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "-xHY_f" /* Dangerous */,
    },
    name: "HARM_CATEGORY_DANGEROUS_CONTENT",
    defaultValue: "BLOCK_MEDIUM_AND_ABOVE",
  },
  {
    label: {
      id: "LkEYm3" /* Civic integrity */,
    },
    name: "HARM_CATEGORY_CIVIC_INTEGRITY",
    defaultValue: "BLOCK_NONE",
  },
];
const REASONING_EFFORT_OPTIONS = [
  {
    label: {
      id: "EdQY6l" /* None */,
    },
    value: "none",
  },
  {
    label: {
      id: "8GG-Pa" /* Minimal */,
    },
    value: "minimal",
  },
  {
    label: {
      id: "nTWWCZ" /* Low */,
    },
    value: "low",
  },
  {
    label: {
      id: "agPptk" /* Medium */,
    },
    value: "medium",
  },
  {
    label: {
      id: "yx_fMc" /* High */,
    },
    value: "high",
  },
  {
    label: {
      id: "3Ski8l" /* Extra High */,
    },
    value: "xhigh",
  },
  {
    label: {
      id: "CK1KXz" /* Max */,
    },
    value: "max",
  },
];
const labelClassName =
  "antialiased font-semibold flex items-center gap-x-2 sm:flex-nowrap flex-wrap";
function ModelParametersEditor({
  modelParameters = {},
  onPatchModelParameters = () => {},
  supportedParameters = [],
  allowCustomParams = false,
  readOnly,
}) {
  const { i18n, _ } = useLingui();
  const {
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
  } = modelParameters;
  const getToolNameSet = useMemo(
    () => new Set(getToolNames(supportedParameters)),
    [supportedParameters],
  );
  const parameterDefinitionsByName = useMemo(
    () =>
      Object.fromEntries(
        supportedParameters
          .filter((supportedParameter) => typeof supportedParameter == "object")
          .map((supportedParameter) => [
            supportedParameter.name,
            supportedParameter,
          ]),
      ),
    [supportedParameters],
  );
  const reasoningEffortOptions = useMemo(
    () =>
      parameterDefinitionsByName.reasoningEffort?.options
        ? REASONING_EFFORT_OPTIONS.filter((item) =>
            parameterDefinitionsByName.reasoningEffort.options.includes(
              item.value,
            ),
          )
        : REASONING_EFFORT_OPTIONS,
    [parameterDefinitionsByName],
  );
  const isMissing =
    !reasoningEffort ||
    reasoningEffortOptions.some((item) => item.value === reasoningEffort);
  return (
    <fieldset disabled={readOnly} className="space-y-4">
      {getToolNameSet.has("contextLimit") && (
        <div>
          <div className={labelClassName}>
            <span>
              <Trans id="7ki9Qg" /* Context limit: */ />{" "}
              {Number(contextLimit) === 0
                ? _({
                    id: "kS_gaE" /* (All) */,
                  })
                : contextLimit}
            </span>
            {readOnly ? null : (
              <LinkButton
                data-element-id="model-settings-context-limit-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    contextLimit: defaultModelParameters.contextLimit,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
                antialiased
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )}
          </div>
          <Stack textSize="xs" tone="body" mt="1" mb="2">
            <Trans
              id="k2UV77" /* The number of messages to include in the context for the AI assistant. When set to 1, the... */
            />
          </Stack>
          <SelectField
            data-element-id="context-limit-select"
            variant="ringSlate"
            scale="selectRoomy"
            rounded="lg"
            layout="borderless"
            value={contextLimit}
            onChange={(event) =>
              onPatchModelParameters({
                contextLimit: Number(event.target.value),
              })
            }
          >
            {Array.from(Array(101).keys()).map((item) => (
              <option value={item} key={item}>
                {item === 0 ? (
                  <Trans id="98vSRA" /* All Previous Messages */ />
                ) : (
                  <Trans
                    id="rt-E3q"
                    /* Last {i} messages */ values={{
                      i: item,
                    }}
                  />
                )}
              </option>
            ))}
          </SelectField>
        </div>
      )}
      {getToolNameSet.has("temperature") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="r6Q6b1"
              /* Temperature: {0} */ values={{
                0:
                  temperature === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : temperature,
              }}
            />
          }
          action={
            readOnly ? null : temperature === null ? (
              <LinkButton
                data-element-id="model-settings-temperature-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: 1,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-temperature-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    temperature: defaultModelParameters.temperature,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="ScdGLq" /* Higher values like 0.8 will make the output more random, while lower values like 0.2 will... */
            />
          }
        >
          {temperature !== null && (
            <>
              <RangeSlider
                data-element-id="model-settings-temperature-input"
                type="range"
                className="transparent cursor-pointer appearance-none"
                value={temperature}
                min={parameterDefinitionsByName.temperature?.min ?? 0}
                max={parameterDefinitionsByName.temperature?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    temperature: parseFloat(event.target.value, 10),
                  })
                }
              />
              <SplitRow weight="semibold" tone="body">
                <div>
                  <Trans id="6LWacs" /* Precise */ />
                </div>
                <div>
                  <Trans id="proQUv" /* Neutral */ />
                </div>
                <div>
                  <Trans id="0xD_Jm" /* Creative */ />
                </div>
              </SplitRow>
            </>
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("presencePenalty") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="DtKN3n"
              /* Presence penalty: {0} */ values={{
                0:
                  presencePenalty === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : presencePenalty,
              }}
            />
          }
          action={
            readOnly ? null : presencePenalty === null ? (
              <LinkButton
                data-element-id="model-settings-presence-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: 0,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-presence-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    presencePenalty: defaultModelParameters.presencePenalty,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="ED63fq" /* How much to penalize new tokens based on whether they appear in the text so far. Increases... */
            />
          }
        >
          {presencePenalty !== null && (
            <>
              <RangeSlider
                data-element-id="model-settings-presence-penalty-input"
                type="range"
                className="transparent cursor-pointer appearance-none"
                value={presencePenalty}
                min={parameterDefinitionsByName.presencePenalty?.min ?? 0}
                max={parameterDefinitionsByName.presencePenalty?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    presencePenalty: parseFloat(event.target.value, 10),
                  })
                }
              />
              <TotalRow
                label={<Trans id="kJygHz" /* Balanced */ />}
                message={<Trans id="9ElpTL" /* Open-minded */ />}
              />
            </>
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("frequencyPenalty") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="CHoLVk"
              /* Frequency penalty: {0} */ values={{
                0:
                  frequencyPenalty === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : frequencyPenalty,
              }}
            />
          }
          action={
            readOnly ? null : frequencyPenalty === null ? (
              <LinkButton
                data-element-id="model-settings-frequency-penalty-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: 0,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-frequency-penalty-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    frequencyPenalty: defaultModelParameters.frequencyPenalty,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="lIWqIu" /* How much to penalize new tokens based on their existing frequency in the text so far. Decr... */
            />
          }
        >
          {frequencyPenalty !== null && (
            <>
              <RangeSlider
                data-element-id="model-settings-frequency-penalty-input"
                type="range"
                className="transparent cursor-pointer appearance-none"
                value={frequencyPenalty}
                min={parameterDefinitionsByName.frequencyPenalty?.min ?? 0}
                max={parameterDefinitionsByName.frequencyPenalty?.max ?? 2}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    frequencyPenalty: parseFloat(event.target.value, 10),
                  })
                }
              />
              <TotalRow
                label={<Trans id="kJygHz" /* Balanced */ />}
                message={<Trans id="ypjVz9" /* Less Repetition */ />}
              />
            </>
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("topP") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="fvdi5P"
              /* Top P: {0} */ values={{
                0:
                  topP === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : topP,
              }}
            />
          }
          action={
            readOnly ? null : topP === null ? (
              <LinkButton
                data-element-id="model-settings-top-p-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: 1,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-top-p-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topP: defaultModelParameters.topP,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="p1aRIt" /* An alternative to sampling with temperature, called nucleus sampling, where the model cons... */
            />
          }
        >
          {topP !== null && (
            <>
              <RangeSlider
                data-element-id="model-settings-top-p-input"
                type="range"
                className="transparent cursor-pointer appearance-none"
                value={topP}
                min={parameterDefinitionsByName.topP?.min ?? 0}
                max={parameterDefinitionsByName.topP?.max ?? 1}
                step={0.01}
                onChange={(event) =>
                  onPatchModelParameters({
                    topP: parseFloat(event.target.value, 10),
                  })
                }
              />
              <TotalRow
                label={<Trans id="6LWacs" /* Precise */ />}
                message={<Trans id="0xD_Jm" /* Creative */ />}
              />
            </>
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("topK") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="VhAZmC"
              /* Top K: {0} */ values={{
                0:
                  topK === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : topK,
              }}
            />
          }
          action={
            readOnly ? null : topK === null ? (
              <LinkButton
                data-element-id="model-settings-top-k-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: "5",
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-top-k-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    topK: defaultModelParameters.topK,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="FjIVLO" /* Only sample from the top K options for each subsequent token. Used to remove "long tail" l... */
            />
          }
        >
          {topK !== null && (
            <Field
              data-element-id="model-settings-top-k-input"
              type="number"
              scale="field"
              layout="borderless"
              tone="gray"
              rounded="lg"
              fill="zincDark"
              mt="2"
              leading="sm6"
              focusRing="blueStrong"
              className="ring-1 ring-inset ring-slate-200 dark:ring-white/20 disabled:text-slate-600 dark:text-slate-400"
              value={topK}
              min={parameterDefinitionsByName.topK?.min ?? 0}
              max={parameterDefinitionsByName.topK?.max}
              step={1}
              onChange={(event) =>
                onPatchModelParameters({
                  topK: event.target.value,
                })
              }
              placeholder="5"
            />
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("maxTokens") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="YUSYqz"
              /* Max tokens: {0} */ values={{
                0:
                  maxTokens === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : maxTokens,
              }}
            />
          }
          action={
            readOnly ? null : maxTokens === null ? (
              <LinkButton
                data-element-id="model-settings-max-tokens-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: "1000",
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-max-tokens-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    maxTokens: defaultModelParameters.maxTokens,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="LSy-DK" /* The maximum number of tokens to generate before stopping. */
            />
          }
        >
          {maxTokens !== null && (
            <Field
              data-element-id="model-settings-max-tokens-input"
              type="number"
              scale="field"
              layout="borderless"
              tone="gray"
              rounded="lg"
              fill="zincDark"
              mt="2"
              leading="sm6"
              focusRing="blueStrong"
              className="ring-1 ring-inset ring-slate-200 dark:ring-white/20 disabled:text-slate-600 dark:text-slate-400"
              value={maxTokens}
              min={parameterDefinitionsByName.maxTokens?.min ?? 0}
              max={parameterDefinitionsByName.maxTokens?.max}
              onChange={(event) =>
                onPatchModelParameters({
                  maxTokens: event.target.value,
                })
              }
              placeholder="1000"
            />
          )}
        </ParameterField>
      )}
      {getToolNameSet.has("safetySettings") && (
        <div>
          <div className={labelClassName}>
            <span className=" align-middle">
              <Trans id="COlLrc" /* Safety settings (Gemini only): */ />{" "}
              {_(
                safetySettings === null
                  ? {
                      id: "23umQ0" /* DEFAULT */,
                    }
                  : {
                      id: "8Tg_JR" /* Custom */,
                    },
              )}
            </span>
            {readOnly ? null : safetySettings === null ? (
              <LinkButton
                data-element-id="model-settings-safety-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    safetySettings: SAFETY_CATEGORIES.reduce(
                      (accumulator, item) => ({
                        ...accumulator,
                        [item.name]: item.defaultValue,
                      }),
                      {},
                    ),
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
                className="align-middle"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-safety-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    safetySettings: defaultModelParameters.safetySettings,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
                className="align-middle"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )}
          </div>
          <HintBlock>
            <Trans
              id="ArkuA2" /* Content is blocked based on the probability that it is harmful. */
            />
          </HintBlock>
          {safetySettings !== null && (
            <Stack
              layout="column"
              line="slate"
              gapY="4"
              mt="4"
              ps="4"
              sideLine="start"
            >
              {SAFETY_CATEGORIES.map((item) => (
                <FieldLabel layout="block" key={item.name}>
                  <Row
                    data-element-id="model-settings-safety-category-item"
                    data-element-key={item.name}
                  >
                    <Paragraph className="min-w-[120px]" tone="strong">
                      {i18n._(item.label)}
                    </Paragraph>
                    <RangeSlider
                      data-element-id="model-settings-safety-category-input"
                      type="range"
                      className="transparent cursor-pointer appearance-none"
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
                  </Row>
                  <Row>
                    <p className="min-w-[120px]" />
                    <ResponsiveGrid
                      columns={6}
                      fullWidth
                      weight="semibold"
                      className="text-slate-600 dark:text-slate-400"
                      textSize="xs"
                    >
                      {items.map((presetOption, index) => (
                        <Stack
                          minZero
                          textAlign="center"
                          className={joinClassNames(
                            "col-span-2",
                            index === 0 && "!text-start !col-span-1",
                            index === items.length - 1 &&
                              "!text-end !col-span-1",
                          )}
                          key={presetOption.label}
                        >
                          {i18n._(presetOption.labelMsg)}
                        </Stack>
                      ))}
                    </ResponsiveGrid>
                  </Row>
                </FieldLabel>
              ))}
            </Stack>
          )}
        </div>
      )}
      {getToolNameSet.has("promptCachingEnabled") && (
        <ParameterField
          labelClassName={labelClassName}
          label={<Trans id="g0_9nA" /* Prompt caching */ />}
          action={
            <ConfigurableToggleSwitch
              data-element-id="model-settings-prompt-caching-toggle"
              size="small"
              enabled={!!promptCachingEnabled}
              setEnabled={(promptCachingEnabled) =>
                onPatchModelParameters({
                  promptCachingEnabled,
                })
              }
            />
          }
          hint={
            <Trans
              id="eVwtTb" /* Enables caching of prompts to reduce token usage in long conversations. Initial setup requ... */
            />
          }
        >
          {promptCachingEnabled ? (
            <Column gap="2">
              <SmallSlateCaption>
                <Trans
                  id="4D6PdY" /* The extended caching option comes with a higher cost compared to the standard option, but... */
                />
              </SmallSlateCaption>
              <SelectField
                data-element-id="promt-caching-select"
                variant="ringSlate"
                scale="selectRoomy"
                rounded="lg"
                layout="borderless"
                value={
                  promptCachingEnabled === "extended" ? "extended" : "standard"
                }
                onChange={(event) =>
                  onPatchModelParameters({
                    promptCachingEnabled: event.target.value,
                  })
                }
              >
                <option value="standard">
                  <Trans id="TJBHlP" /* Standard */ />
                </option>
                <option value="extended">
                  <Trans id="HtEG00" /* Extended */ />
                </option>
              </SelectField>
            </Column>
          ) : null}
        </ParameterField>
      )}
      {getToolNameSet.has("reasoningEffort") &&
      reasoningEffortOptions.length ? (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="wdAQBn"
              /* Reasoning effort (reasoning models only): {0} */ values={{
                0:
                  reasoningEffort === null ? (
                    _({
                      id: "23umQ0" /* DEFAULT */,
                    })
                  ) : (
                    <CapitalizedText>{reasoningEffort}</CapitalizedText>
                  ),
              }}
            />
          }
          action={
            readOnly ? null : reasoningEffort === null ? (
              <LinkButton
                data-element-id="model-settings-reasoning-effort-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: "medium",
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-reasoning-effort-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    reasoningEffort: defaultModelParameters.reasoningEffort,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="ZRNIoK" /* Constrains effort on reasoning for reasoning models. Reducing reasoning effort can result... */
            />
          }
        >
          {reasoningEffort !== null && (
            <SelectField
              data-element-id="model-settings-reasoning-effort-select"
              variant="ringSlate"
              scale="selectRoomy"
              rounded="lg"
              layout="borderless"
              value={reasoningEffort}
              onChange={(event) =>
                onPatchModelParameters({
                  reasoningEffort: event.target.value,
                })
              }
            >
              {isMissing ? null : (
                <option value={reasoningEffort}>
                  {reasoningEffort} <Trans id="leFaL_" /* (Unsupported) */ />
                </option>
              )}
              {reasoningEffortOptions.map((item) => (
                <option value={item.value} key={item.value}>
                  {i18n._(item.label)}
                </option>
              ))}
            </SelectField>
          )}
        </ParameterField>
      ) : null}
      {getToolNameSet.has("imageSize") && (
        <ParameterField
          labelClassName={labelClassName}
          label={
            <Trans
              id="eKU-46"
              /* Image resolution: {0} */ values={{
                0:
                  imageSize === null
                    ? _({
                        id: "23umQ0" /* DEFAULT */,
                      })
                    : imageSize,
              }}
            />
          }
          action={
            readOnly ? null : imageSize === null ? (
              <LinkButton
                data-element-id="model-settings-image-size-enable-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: "1K",
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="o-XJ9D" /* Change */ />)
              </LinkButton>
            ) : (
              <LinkButton
                data-element-id="model-settings-image-size-reset-button"
                onClick={() =>
                  onPatchModelParameters({
                    imageSize: defaultModelParameters.imageSize,
                  })
                }
                variant="linkAuto"
                weight="semibold"
                scale="xs"
              >
                (<Trans id="L-rMC9" /* Reset to default */ />)
              </LinkButton>
            )
          }
          hint={
            <Trans
              id="nT5uCQ" /* The resolution of generated images. Higher resolutions produce more detailed images but ma... */
            />
          }
        >
          {imageSize !== null && (
            <SelectField
              data-element-id="model-settings-image-size-select"
              variant="ringSlate"
              scale="selectRoomy"
              rounded="lg"
              layout="borderless"
              value={imageSize}
              onChange={(event) =>
                onPatchModelParameters({
                  imageSize: event.target.value,
                })
              }
            >
              {(
                parameterDefinitionsByName.imageSize?.options || [
                  "1K",
                  "2K",
                  "4K",
                ]
              ).map((imageSizeOption) => (
                <option value={imageSizeOption} key={imageSizeOption}>
                  {imageSizeOption}
                </option>
              ))}
            </SelectField>
          )}
        </ParameterField>
      )}
      {allowCustomParams ? (
        <ParameterField
          labelClassName={labelClassName}
          label={<Trans id="3NliSw" /* Custom model parameters */ />}
          action={
            <ConfigurableToggleSwitch
              data-element-id="model-settings-extra-params-toggle"
              size="small"
              enabled={extraModelParamsEnabled}
              setEnabled={(extraModelParamsEnabled) =>
                onPatchModelParameters({
                  extraModelParamsEnabled,
                })
              }
            />
          }
          hint={
            <Trans
              id="C_OtZE" /* Custom parameters are added to the request body of the API call. This setting may override... */
            />
          }
        >
          {extraModelParamsEnabled ? (
            <div>
              <HintBlock>
                <Trans id="lNYNhx" /* Enter a valid JSON object: */ />
              </HintBlock>
              <JsonEditorTextarea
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
        </ParameterField>
      ) : null}
    </fieldset>
  );
}
export { ModelParametersEditor };
