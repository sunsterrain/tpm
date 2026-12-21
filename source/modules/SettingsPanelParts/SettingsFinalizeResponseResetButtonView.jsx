import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { UnderlineButtonXs } from "../components/buttons/TextButtons.jsx";
import { FinalizePromptSettingsInput } from "../components/forms/FinalizePromptSettingsInput.jsx";
export function SettingsFinalizeResponseResetButtonView({
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(
      initialValues?.prompt || FINALIZE_RESPONSES_PROMPT,
    );
  return (
    <div className="w-full space-y-1">
      <div className="text-sm space-x-1">
        <span>
          <Trans id="p7xApR" />
        </span>
        {value !== FINALIZE_RESPONSES_PROMPT ? (
          <UnderlineButtonXs
            data-element-id="settings-finalize-response-reset-button"
            onClick={() => {
              setValue(FINALIZE_RESPONSES_PROMPT);
              onUpdate("prompt", FINALIZE_RESPONSES_PROMPT);
            }}
          >
            (<Trans id="L-rMC9" />)
          </UnderlineButtonXs>
        ) : null}
      </div>
      <FinalizePromptSettingsInput
        rows={3}
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          onUpdate("prompt", event.target.value);
        }}
        placeholder={_({
          id: "RswDuF",
        })}
      />
    </div>
  );
}
