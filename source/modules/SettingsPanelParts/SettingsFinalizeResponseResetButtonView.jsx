import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { UnderlineButtonXs } from "../components/common/UnderlineButtonXs.jsx";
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
      </Stack>
      <textarea
        data-element-id="finalize-prompt-settings-input"
        rows={3}
        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-xl"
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
