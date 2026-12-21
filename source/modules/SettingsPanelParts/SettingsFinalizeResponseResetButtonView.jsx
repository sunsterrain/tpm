import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { Button } from "../components/ui/Button.jsx";
import { Field } from "../components/ui/Field.jsx";
export function SettingsFinalizeResponseResetButtonView({
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(
      initialValues?.prompt || FINALIZE_RESPONSES_PROMPT,
    );
  return (
    <Stack space="1" fullWidth>
      <div className="text-sm space-x-1">
        <span>
          <Trans id="p7xApR" />
        </span>
        {value !== FINALIZE_RESPONSES_PROMPT ? (
          <Button
            data-element-id="settings-finalize-response-reset-button"
            onClick={() => {
              setValue(FINALIZE_RESPONSES_PROMPT);
              onUpdate("prompt", FINALIZE_RESPONSES_PROMPT);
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
        data-element-id="finalize-prompt-settings-input"
        rows={3}
        variant="insetSelect"
        rounded="xl"
        layout="plain"
        fullWidth
        text="base"
        className="p-3"
        value={value}
        onChange={(event) => {
          setValue(event.target.value);
          onUpdate("prompt", event.target.value);
        }}
        placeholder={_({
          id: "RswDuF",
        })}
      />
    </Stack>
  );
}
