import { useCallback } from "react";
import { Trans } from "@lingui/react";
import { Button } from "../../../shared/ui/Button.tsx";

interface ClearOutputSettingsButtonProps {
  setOutputTone: (value: string) => void;
  setOutputLanguage: (value: string) => void;
  setOutputStyle: (value: string) => void;
  setOutputFormat: (value: string) => void;
  setOutputCustomInstructions: (value: string) => void;
}

export function ClearOutputSettingsButton({
  setOutputTone,
  setOutputLanguage,
  setOutputStyle,
  setOutputFormat,
  setOutputCustomInstructions,
}: ClearOutputSettingsButtonProps) {
  const clearOutputSettings = useCallback(() => {
    setOutputTone("");
    setOutputLanguage("");
    setOutputStyle("");
    setOutputFormat("");
    setOutputCustomInstructions("");
  }, [
    setOutputTone,
    setOutputLanguage,
    setOutputStyle,
    setOutputFormat,
    setOutputCustomInstructions,
  ]);
  return (
    <Button
      data-element-id="clear-output-settings-button"
      onClick={clearOutputSettings}
      className="px-4 py-2.5 text-blue-600 dark:text-blue-400 ring-1 ring-blue-600 rounded-xl font-semibold w-full transition-colors text-base text-center focus-visible:outline-blue-600 justify-center leading-normal ring-inset hover:bg-blue-600/20 active:bg-blue-600/25 dark:ring-blue-400 items-center gap"
    >
      <Trans id="Reset to default" />
    </Button>
  );
}
