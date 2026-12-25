import { useState } from "react";
import { getOutputCustomInstructions } from "../../generation/prompts.js";

/** Tone, language, style and format asked for in replies, plus the menu and dialog that set them. */
export function useOutputSettings(chatParams) {
  const [isOutputSettingsDialogOpen, setIsOutputSettingsDialogOpen] = useState(
    chatParams?.showOutputSettings || "",
  );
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
    isOutputSettingsDialogOpen,
    setIsOutputSettingsDialogOpen,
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
