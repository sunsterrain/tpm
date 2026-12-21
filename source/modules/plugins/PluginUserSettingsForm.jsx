import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
var ToolboxApi = ToolboxApiImport;
let d =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
function PluginUserSettingsForm({
  userSettings,
  entries,
  onSave,
  readOnly,
  showInput = true,
}) {
  let [x, f] = React.useState(entries),
    [h, g] = React.useState(false),
    b = async () => {
      g(true);
      try {
        await onSave(x);
      } catch (error) {
        console.error(error);
      }
      g(false);
    };
  React.useEffect(() => {
    f(entries);
  }, [entries]);
  let j = Object.keys(x).some((e) => x[e] !== entries[e]);
  return (
    <div className="flex flex-col gap-4">
      {0 === (userSettings || []).length ? (
        <p className="text-center text-slate-500 dark:text-slate-400 p-4">
          <Trans id="saqKEO" />
        </p>
      ) : null}
      <div className="space-y-2">
        {(userSettings || []).map((e, a) => (
          <div
            data-element-id="plugins-user-settings-item"
            data-element-key={e.name}
            className="flex flex-col gap-2"
            key={a}
          >
            <div>
              <label
                className={joinClassNames(
                  "block text-sm font-medium leading-6",
                  e.required && !x[e.name]
                    ? "text-red-600 dark:text-red-400"
                    : "",
                )}
              >
                {e.label}
                {e.required ? " *" : ""}
              </label>
              {e.description ? (
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {e.description}
                </div>
              ) : null}
            </div>
            {showInput ? (
              <ReactJsxRuntime.Fragment>
                {"enum" === e.type ? (
                  <select
                    data-element-id="plugins-user-settings-select"
                    id="model"
                    className="h-10 sm:text-sm disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base dark:placeholder:text-slate-400 px-3 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg"
                    value={x[e.name]}
                    onChange={(t) => {
                      f((s) => ({
                        ...s,
                        [e.name]: t.target.value,
                      }));
                    }}
                    disabled={h || readOnly}
                  >
                    <option value={""}>
                      <Trans id="nMAlk3" />
                    </option>
                    {(e.values || []).map((s, a) => (
                      <option value={s} key={a}>
                        {e.valueLabels?.[s] ?? s}
                      </option>
                    ))}
                  </select>
                ) : "password" === e.type ||
                  (0, ToolboxApi.v)(entries[e.name]) ? (
                  <SecretInput
                    data-element-id="plugins-user-settings-secret-input"
                    type={e.type || "text"}
                    placeholder={e.placeholder || e.label}
                    className={d}
                    value={x[e.name]}
                    disabled={h || readOnly}
                    onChange={(t) => {
                      f((s) => ({
                        ...s,
                        [e.name]: t,
                      }));
                    }}
                  />
                ) : (
                  <input
                    data-element-id="plugins-user-settings-input"
                    type={e.type || "text"}
                    placeholder={e.placeholder || e.label}
                    className={d}
                    autoComplete="new-password"
                    data-1p-ignore={true}
                    data-lpignore="true"
                    value={x[e.name] || ""}
                    disabled={h || readOnly}
                    onChange={(t) => {
                      let s =
                        "number" === e.type
                          ? Number(t.target.value)
                          : t.target.value;
                      f((t) => ({
                        ...t,
                        [e.name]: s,
                      }));
                    }}
                  />
                )}
              </ReactJsxRuntime.Fragment>
            ) : null}
          </div>
        ))}
      </div>
      {readOnly || 0 === (userSettings || []).length ? null : (
        <ThemedButton
          data-element-id="plugins-user-settings-save-button"
          onClick={b}
          disabled={!j || h || readOnly}
          type="submit"
          theme="blue"
          className="w-fit"
        >
          {h ? <LoadingSpinner /> : null}
          <span>
            <Trans id="tfDRzk" />
          </span>
        </ThemedButton>
      )}
    </div>
  );
}
export { PluginUserSettingsForm };
