import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { PencilLineIcon } from "../ChatStorage.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
export function ModelSettingsPresetNameInputView({
  existingPreset,
  onSave,
  onRename,
}) {
  let [a, n] = React.useState(!1),
    [i, r] = React.useState(""),
    l = () => {
      n(!1);
      r("");
    };
  return existingPreset ? (
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
      {a ? (
        <input
          data-element-id="model-settings-preset-name-input"
          autoFocus={!0}
          className="bg-transparent border-0 rounded-md px-2 py-1 text-sm text-slate-900 dark:text-white w-full max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[--main-dark-popup-color]"
          value={i}
          onChange={(e) => {
            r(e.target.value);
          }}
          onBlur={l}
          onKeyDown={(e) => {
            e.stopPropagation();
            if ("Enter" === e.key) {
              let t;
              (t = i.trim()) && onRename?.(t);
              l();
              e.preventDefault();
              e.stopPropagation();
            }
            if ("Escape" === e.key) {
              l();
              e.preventDefault();
              e.stopPropagation();
            }
          }}
        />
      ) : (
        <ReactJsxRuntime.Fragment>
          <span className="truncate">{existingPreset.name}</span>
          <button
            data-element-id="model-settings-preset-rename-button"
            type="button"
            className="flex items-center justify-center text-slate-500 dark:text-slate-300 hover:text-slate-700 dark:hover:text-slate-100"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "D75sQI",
            })}
            onClick={() => {
              if (existingPreset) {
                n(!0);
                r(existingPreset.name || "");
              }
            }}
            aria-label={i18n._({
              id: "D75sQI",
            })}
          >
            <PencilLineIcon className="w-4 h-4" />
          </button>
        </ReactJsxRuntime.Fragment>
      )}
    </div>
  ) : (
    <button
      data-element-id="model-settings-preset-save-button"
      className="text-sm text-blue-600 dark:text-blue-400 hover:underline focus-visible:outline-blue-600 inline-flex items-center gap-1"
      onClick={onSave}
    >
      <PlusIcon className="w-4 h-4" />
      <Trans id="n818DK" />
    </button>
  );
}
