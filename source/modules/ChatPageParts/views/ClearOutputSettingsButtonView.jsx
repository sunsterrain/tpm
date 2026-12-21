import * as React from "react";
import { ClearOutputSettingsButton } from "../../components/buttons/ClearOutputSettingsButton.jsx";
import { Trans } from "@lingui/react";
export function ClearOutputSettingsButtonView({
  setOutputTone,
  setOutputLanguage,
  setOutputStyle,
  setOutputFormat,
  setOutputCustomInstructions,
}) {
  let handleClick = React.useCallback(() => {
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
    <ClearOutputSettingsButton onClick={handleClick}>
      <Trans id="L-rMC9" />
    </ClearOutputSettingsButton>
  );
}
