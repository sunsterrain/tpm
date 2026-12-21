import "../SettingsPanel.jsx";
import { chatTitlePrompt } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
export function SettingsTitleGenerationModelSelectView({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  let { _: i } = useLingui(),
    [n, d] = React.useState(initialValues?.model || ""),
    [o, c] = React.useState(initialValues?.prompt || chatTitlePrompt),
    u = React.useMemo(
      () => Object.fromEntries(modelOptions.map((e) => [e.id, e])),
      [modelOptions],
    );
  return (
    <details>
      <summary className="cursor-pointer text-sm text-blue-500 hover:underline">
        <Trans id="JiIKww" />
      </summary>
      <div>
        <div className="mt-2">
          <div className="text-sm text-slate-900 dark:text-white">
            <Trans id="IYfgnQ" />
          </div>
          <div className="mt-1 text-slate-500 dark:text-slate-400 text-xs w-full">
            <Trans id="_WLkpC" />
          </div>
          <select
            data-element-id="settings-title-generation-model-select"
            className="mt-1 h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 grow w-full border-none rounded-lg"
            value={u[n] ? n : ""}
            onChange={(e) => {
              d(e.target.value);
              onUpdate("model", e.target.value);
            }}
          >
            <option value={""}>
              <Trans id="R9Khdg" />
            </option>
            {modelOptions.map((e) => (
              <option value={e.id} key={e.id}>
                {e.title}
              </option>
            ))}
          </select>
        </div>
        <div className="mt-4 w-full space-y-1">
          <div className="text-sm space-x-1">
            <span>
              <Trans id="p7xApR" />
            </span>
            {o !== chatTitlePrompt ? (
              <button
                data-element-id="settings-title-generation-reset-button"
                onClick={() => {
                  c(chatTitlePrompt);
                  onUpdate("prompt", chatTitlePrompt);
                }}
                className="text-blue-500 hover:underline text-xs"
              >
                (<Trans id="L-rMC9" />)
              </button>
            ) : null}
          </div>
          <textarea
            data-element-id="settings-title-generation-prompt-textarea"
            type="text"
            className="disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 p-3 focus:ring-blue-600 focus:ring-2 grow w-full h-full border-none rounded-xl"
            value={o}
            onChange={(e) => {
              c(e.target.value);
              onUpdate("prompt", e.target.value);
            }}
            placeholder={i({
              id: "RZceWA",
            })}
          />
        </div>
      </div>
    </details>
  );
}
