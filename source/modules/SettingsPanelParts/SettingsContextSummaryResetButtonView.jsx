import "../SettingsPanel.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { UnderlineButtonXs } from "../components/buttons/TextButtons.jsx";
import { SettingsContextSummaryPromptTextarea } from "../components/forms/SettingsContextSummaryPromptTextarea.jsx";
export function SettingsContextSummaryResetButtonView({
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(
      initialValues?.prompt || CONTEXT_LIMIT_SUMMARY_PROMPT,
    );
  return (
    <details>
      <summary className="cursor-pointer text-sm text-blue-500 hover:underline">
        <Trans id="JiIKww" />
      </summary>
      <div className="mt-2 w-full space-y-1">
        <div className="text-sm space-x-1">
          <span>
            <Trans id="p7xApR" />
          </span>
          {value !== CONTEXT_LIMIT_SUMMARY_PROMPT ? (
            <UnderlineButtonXs
              data-element-id="settings-context-summary-reset-button"
              onClick={() => {
                setValue(CONTEXT_LIMIT_SUMMARY_PROMPT);
                onUpdate("prompt", CONTEXT_LIMIT_SUMMARY_PROMPT);
              }}
            >
              (<Trans id="L-rMC9" />)
            </UnderlineButtonXs>
          ) : null}
        </div>
        <SettingsContextSummaryPromptTextarea
          type="text"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            onUpdate("prompt", event.target.value);
          }}
          placeholder={_({
            id: "iHZkIX",
          })}
        />
      </div>
    </details>
  );
}
