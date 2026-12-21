import "../SettingsPanel.jsx";
import { FINALIZE_RESPONSES_PROMPT } from "../state/ApplicationConstants.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function SettingsFinalizeResponseResetButtonView({
  initialValues,
  onUpdate,
}) {
  let { _: l } = useLingui(),
    [n, r] = React.useState(initialValues?.prompt || FINALIZE_RESPONSES_PROMPT);
  return (
    <div className="w-full space-y-1">
      <div className="text-sm space-x-1">
        <span>
          <Trans id="p7xApR" />
        </span>
        {n !== FINALIZE_RESPONSES_PROMPT ? (
          <button
            data-element-id="settings-finalize-response-reset-button"
            onClick={() => {
              r(FINALIZE_RESPONSES_PROMPT);
              onUpdate("prompt", FINALIZE_RESPONSES_PROMPT);
            }}
            className="text-blue-500 hover:underline text-xs"
          >
            (<Trans id="L-rMC9" />)
          </button>
        ) : null}
      </div>
      <textarea
        data-element-id="finalize-prompt-settings-input"
        rows={3}
        className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-xl"
        value={n}
        onChange={(e) => {
          r(e.target.value);
          onUpdate("prompt", e.target.value);
        }}
        placeholder={l({
          id: "RswDuF",
        })}
      />
    </div>
  );
}
