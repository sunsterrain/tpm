import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import { Text } from "../../shared/ui/Text.tsx";
import { Trans, useLingui } from "@lingui/react";
import { SafetySettingLink } from "./ui/SafetySettingLink.tsx";
import { SAFETY_CATEGORIES } from "./geminiSafetyCategories.ts";
import { defaultModelParameters } from "./modelDefaults.ts";
import { HintBlock } from "./ui/HintBlock.tsx";
import { SafetyCategoryList, ParameterPresetGrid } from "./ModelParametersEditorElements.tsx";
import { FieldLabel } from "../../shared/ui/FieldLabel.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { GEMINI_SAFETY_THRESHOLDS } from "./geminiSafetyThresholds.ts";

type SafetyThresholdLabelProps = Omit<StackProps, "first" | "last"> & {
  first: boolean;
  last: boolean;
};

function SafetyThresholdLabel({ first, last, ...props }: SafetyThresholdLabelProps) {
  return (
    <Stack
      minZero
      textAlign="center"
      spanCols="2"
      className={joinClassNames(
        first && "!text-start !col-span-1",
        last && "!text-end !col-span-1",
      )}
      {...props}
    />
  );
}

interface GeminiSafetySettingsProps {
  safetySettings: any;
  readOnly: boolean | undefined;
  onPatchModelParameters: (...args: any[]) => void;
}

export function GeminiSafetySettings({
  safetySettings,
  readOnly,
  onPatchModelParameters,
}: GeminiSafetySettingsProps) {
  const { _, i18n } = useLingui();
  return (
    <div>
      <Row weight="semibold" gapX="2" wrapItems antialiased wrapItemsSm="nowrap">
        <Text vertical="middle">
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
        </Text>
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
      </Row>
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
                <Paragraph minWidth="120px" tone="strong">
                  {i18n._(item.label)}
                </Paragraph>
                <RangeSlider
                  data-element-id="model-settings-safety-category-input"
                  type="range"
                  plainLook
                  cursor="pointer"
                  className="transparent"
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
                <Text as="p" minWidth="120px" />
                <ParameterPresetGrid>
                  {GEMINI_SAFETY_THRESHOLDS.map((presetOption, index) => (
                    <SafetyThresholdLabel
                      first={index === 0}
                      last={index === GEMINI_SAFETY_THRESHOLDS.length - 1}
                      key={presetOption.label}
                    >
                      {i18n._(presetOption.labelMsg)}
                    </SafetyThresholdLabel>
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
