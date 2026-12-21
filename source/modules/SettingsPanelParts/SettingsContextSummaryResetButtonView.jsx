import "../SettingsPanel.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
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
      <Stack space="1" fullWidth className="mt-2">
        <div className="text-sm space-x-1">
          <span>
            <Trans id="p7xApR" />
          </span>
          {value !== CONTEXT_LIMIT_SUMMARY_PROMPT ? (
            <Button
              data-element-id="settings-context-summary-reset-button"
              onClick={() => {
                setValue(CONTEXT_LIMIT_SUMMARY_PROMPT);
                onUpdate("prompt", CONTEXT_LIMIT_SUMMARY_PROMPT);
              }}
              variant="link"
              scale="xs"
            >
              (<Trans id="L-rMC9" />)
            </Button>
          ) : null}
        </div>
        <Field
          as="textarea"
          data-element-id="settings-context-summary-prompt-textarea"
          type="text"
          variant="insetSelect"
          rounded="xl"
          layout="plain"
          fullWidth
          text="base"
          className="p-3 h-full"
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
            onUpdate("prompt", event.target.value);
          }}
          placeholder={_({
            id: "iHZkIX",
          })}
        />
      </Stack>
    </details>
  );
}
