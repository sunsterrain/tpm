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
      padding="action"
      tone="link"
      ringLine="blue"
      rounded="xl"
      weight="semibold"
      fullWidth
      transition="colors"
      scale="base"
      align="center"
      outlineColor="blue"
      justify="center"
      leading="normal"
      ringBy="inset"
      className="hover:bg-blue-600/20 active:bg-blue-600/25 dark:ring-blue-400 items-center gap"
    >
      <Trans id="L-rMC9" /* Reset to default */ />
    </Button>
  );
}
