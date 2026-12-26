import { labelClassName } from "./parameterLabelClass.ts";
import { Trans, useLingui } from "@lingui/react";
import { SafetySettingLink } from "./ui/SafetySettingLink.jsx";
import { SAFETY_CATEGORIES } from "./geminiSafetyCategories.ts";
import { defaultModelParameters } from "./modelDefaults.ts";
import { HintBlock } from "./ui/HintBlock.jsx";
import { SafetyCategoryList, ParameterPresetGrid } from "./ModelParametersEditorElements.jsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.jsx";
import { GEMINI_SAFETY_THRESHOLDS } from "./geminiSafetyThresholds.ts";
import { Stack } from "../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

export function GeminiSafetySettings({ safetySettings, readOnly, onPatchModelParameters }) {
  const { _, i18n } = useLingui();
  return (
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
          <SafetySettingLink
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
          >
            (<Trans id="o-XJ9D" /* Change */ />)
          </SafetySettingLink>
        ) : (
          <SafetySettingLink
            data-element-id="model-settings-safety-reset-button"
            onClick={() =>
              onPatchModelParameters({
                safetySettings: defaultModelParameters.safetySettings,
              })
            }
          >
            (<Trans id="L-rMC9" /* Reset to default */ />)
          </SafetySettingLink>
        )}
      </div>
      <HintBlock>
        <Trans id="ArkuA2" /* Content is blocked based on the probability that it is harmful. */ />
      </HintBlock>
      {safetySettings !== null && (
        <SafetyCategoryList>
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
                  value={GEMINI_SAFETY_THRESHOLDS[safetySettings?.[item.name]]}
                  onChange={(event) => {
                    onPatchModelParameters({
                      safetySettings: {
                        ...safetySettings,
                        [item.name]: GEMINI_SAFETY_THRESHOLDS[event.target.value].value,
                      },
                    });
                  }}
                />
              </Row>
              <Row>
                <p className="min-w-[120px]" />
                <ParameterPresetGrid>
                  {GEMINI_SAFETY_THRESHOLDS.map((presetOption, index) => (
                    <Stack
                      minZero
                      textAlign="center"
                      className={joinClassNames(
                        "col-span-2",
                        index === 0 && "!text-start !col-span-1",
                        index === GEMINI_SAFETY_THRESHOLDS.length - 1 && "!text-end !col-span-1",
                      )}
                      key={presetOption.label}
                    >
                      {i18n._(presetOption.labelMsg)}
                    </Stack>
                  ))}
                </ParameterPresetGrid>
              </Row>
            </FieldLabel>
          ))}
        </SafetyCategoryList>
      )}
    </div>
  );
}
