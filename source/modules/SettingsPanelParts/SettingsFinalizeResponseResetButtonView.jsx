import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
export function SettingsFinalizeResponseResetButtonView({
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [value, setValue] = React.useState(
      initialValues?.prompt || FINALIZE_RESPONSES_PROMPT,
    );
  return (
    <Stack fullWidth space="1">
      <Stack textSize="sm" spaceX="1">
        <span>
          <Trans id="p7xApR" />
        </span>
        {value !== FINALIZE_RESPONSES_PROMPT ? (
          <LinkButton
            data-element-id="settings-finalize-response-reset-button"
            onClick={() => {
              setValue(FINALIZE_RESPONSES_PROMPT);
              onUpdate("prompt", FINALIZE_RESPONSES_PROMPT);
            }}
            scale="xs"
          >
            (<Trans id="L-rMC9" />)
          </LinkButton>
        ) : null}
      </Stack>
      <TextAreaField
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
