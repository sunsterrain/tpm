import type { ComponentProps } from "react";
import { SpeechSlider } from "./SpeechSlider.tsx";

import { Trans } from "@lingui/react";

function ElevenModelWarning(props: ComponentProps<"div">) {
  return (
    <div
      className="border-red-200 dark:border-red-800 p-2 rounded-lg text-xs mt-2 border text-red-600 bg-red-50 dark:text-red-500 dark:bg-red-900/10"
      {...props}
    />
  );
}

interface ElevenLabsStabilityFieldProps {
  speechSettings: Record<string, any> | undefined;
  elevenStability: number;
  handleChangeSpeechSetting?: (changes: Record<string, any>) => void;
  setElevenStability: (nextStateOrUpdater: number | ((previousState: number) => number)) => void;
  activeModelID: string;
}

export function ElevenLabsStabilityField({
  speechSettings,
  elevenStability,
  handleChangeSpeechSetting,
  setElevenStability,
  activeModelID,
}: ElevenLabsStabilityFieldProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between items-center">
        <label className="font-semibold shrink-0">
          <Trans id="Stability" />
        </label>
        <span className="text-xs text-slate-600 dark:text-slate-400">
          {speechSettings?.elevenStability ?? elevenStability}
        </span>
      </div>
      <SpeechSlider
        elementId="settings-elevenlabs-stability-input"
        settingName="elevenStability"
        max={1}
        step={0.05}
        speechSettings={speechSettings}
        handleChangeSpeechSetting={handleChangeSpeechSetting}
        savedValue={elevenStability}
        onSaveValue={setElevenStability}
        startLabel={<Trans id="More variable" />}
        endLabel={<Trans id="More stable" />}
      />
      <div className="text-xs text-gray-500">
        <Trans id="Increasing stability will make the voice more consistent between re-generations, but it can also make it sounds a bit monotone. On longer text fragments we recommend lowering this value." />
      </div>
      {activeModelID === "eleven_v3" &&
        ![0, 0.5, 1].includes(parseFloat(speechSettings?.elevenStability ?? elevenStability)) && (
          <ElevenModelWarning>
            <Trans id="⚠️ Eleven v3 model only supports Stability values of 0, 0.5, or 1. Please adjust the slider to one of these values to avoid errors." />
          </ElevenModelWarning>
        )}
    </div>
  );
}
