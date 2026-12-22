import "../SettingsPanel.jsx";
import { CONTEXT_LIMIT_SUMMARY_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { BlueSummary } from "../components/common/BlueSummary.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { UnderlineButtonXs } from "../components/common/UnderlineButtonXs.jsx";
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
        </Stack>
        <textarea
          data-element-id="settings-context-summary-prompt-textarea"
          type="text"
          className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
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
