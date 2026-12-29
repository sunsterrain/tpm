import type { ComponentProps } from "react";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";

import { Trans, useLingui } from "@lingui/react";
import { SafetySettingLink } from "./ui/SafetySettingLink.tsx";
import { SAFETY_CATEGORIES } from "./geminiSafetyCategories.ts";
import { defaultModelParameters } from "./modelDefaults.ts";
import { HintBlock } from "./ui/HintBlock.tsx";

import { RangeSlider } from "../../shared/ui/RangeSlider.tsx";
import { GEMINI_SAFETY_THRESHOLDS } from "./geminiSafetyThresholds.ts";

type SafetyThresholdLabelProps = Omit<ComponentProps<"div">, "first" | "last"> & {
  first: boolean;
  last: boolean;
};

function SafetyThresholdLabel({ first, last, ...props }: SafetyThresholdLabelProps) {
  return (
    <div
      className={`min-w-0 text-center col-span-2 ${
        joinClassNames(first && "!text-start !col-span-1", last && "!text-end !col-span-1") || ""
      }`}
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
  const { _: translate, i18n } = useLingui();
  return (
    <div>
      <div className="flex items-center font-semibold gap-x-2 flex-wrap antialiased sm:flex-nowrap">
        <span className="align-middle">
          <Trans id="Safety settings (Gemini only):" />{" "}
          {translate(
            safetySettings === null
              ? {
                  id: "DEFAULT",
                }
              : {
                  id: "Custom",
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
            (<Trans id="Change" />)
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
            (<Trans id="Reset to default" />)
          </SafetySettingLink>
        )}
      </div>
      <HintBlock>
        <Trans id="Content is blocked based on the probability that it is harmful." />
      </HintBlock>
      {safetySettings !== null && (
        <div className="flex flex-col border-slate-200 dark:border-slate-700 gap-y-4 mt-4 ps-4 border-s">
          {SAFETY_CATEGORIES.map((item) => (
            <label className="block" key={item.name}>
              <div
                className="flex items-center"
                data-element-id="model-settings-safety-category-item"
                data-element-key={item.name}
              >
                <p className="min-w-[120px] text-slate-900 dark:text-white">{i18n._(item.label)}</p>
                <RangeSlider
                  data-element-id="model-settings-safety-category-input"
                  type="range"
                  className="appearance-none cursor-pointer transparent"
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
              </div>
              <div className="flex items-center">
                <p className="min-w-[120px]" />
                <div className="grid grid-cols-6 w-full font-semibold text-xs text-slate-600 dark:text-slate-400">
                  {GEMINI_SAFETY_THRESHOLDS.map((presetOption, index) => (
                    <SafetyThresholdLabel
                      first={index === 0}
                      last={index === GEMINI_SAFETY_THRESHOLDS.length - 1}
                      key={presetOption.label}
                    >
                      {i18n._(presetOption.labelMsg)}
                    </SafetyThresholdLabel>
                  ))}
                </div>
              </div>
            </label>
          ))}
        </div>
      )}
    </div>
  );
}
