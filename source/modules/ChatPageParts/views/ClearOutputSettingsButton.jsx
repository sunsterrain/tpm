import { useCallback } from "react";
import { Trans } from "@lingui/react";
export function ClearOutputSettingsButton({
  setOutputTone,
  setOutputLanguage,
  setOutputStyle,
  setOutputFormat,
  setOutputCustomInstructions,
}) {
  const handleClick = useCallback(() => {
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
    <button
      data-element-id="clear-output-settings-button"
      onClick={handleClick}
      className="transition-colors hover:bg-blue-600/20 active:bg-blue-600/25 focus-visible:outline-blue-600 py-2.5 w-full px-4 rounded-xl ring-1 ring-inset ring-blue-600 dark:ring-blue-400 justify-center items-center gap text-center text-blue-600 dark:text-blue-400 text-base font-semibold leading-normal"
    >
      <Trans id="L-rMC9" /* Reset to default */ />
    </button>
  );
}
