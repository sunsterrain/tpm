import "../SettingsPanel.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { TextAreaField } from "../components/ui/TextAreaField.jsx";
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
      <BlueSummary>
        <Trans id="JiIKww" />
      </BlueSummary>
      <Stack mt="2" fullWidth space="1">
        <Stack textSize="sm" spaceX="1">
          <span>
            <Trans id="p7xApR" />
          </span>
          {value !== CONTEXT_LIMIT_SUMMARY_PROMPT ? (
            <LinkButton
              data-element-id="settings-context-summary-reset-button"
              onClick={() => {
                setValue(CONTEXT_LIMIT_SUMMARY_PROMPT);
                onUpdate("prompt", CONTEXT_LIMIT_SUMMARY_PROMPT);
              }}
              scale="xs"
            >
              (<Trans id="L-rMC9" />)
            </LinkButton>
          ) : null}
        </Stack>
        <TextAreaField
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
