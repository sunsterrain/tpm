import type { ModelParameters } from "../../../../shared/types";
import { useState } from "react";
import { getOutputCustomInstructions } from "../../generation/prompts.ts";

/** Tone, language, style and format asked for in replies, plus the menu that sets them. */
export function useOutputSettings(chatParams: Partial<ModelParameters> | undefined) {
  const [outputTone, setOutputTone] = useState(chatParams?.outputTone || "");
  const [outputLanguage, setOutputLanguage] = useState(chatParams?.outputLanguage || "");
  const [outputStyle, setOutputStyle] = useState(chatParams?.outputStyle || "");
  const [outputFormat, setOutputFormat] = useState(chatParams?.outputFormat || "");
  const [outputCustomInstructions, setOutputCustomInstructions] = useState(
    getOutputCustomInstructions(chatParams),
  );
  const hasOutputSettings = !!(
    outputTone ||
    outputLanguage ||
    outputStyle ||
    outputFormat ||
    outputCustomInstructions
  );
  const [isOutputSettingsOpen, setIsOutputSettingsOpen] = useState(false);
  return {
    outputTone,
    setOutputTone,
    outputLanguage,
    setOutputLanguage,
    outputStyle,
    setOutputStyle,
    outputFormat,
    setOutputFormat,
    outputCustomInstructions,
    setOutputCustomInstructions,
    hasOutputSettings,
    isOutputSettingsOpen,
    setIsOutputSettingsOpen,
  };
}
