import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Column2, Column4 } from "../components/layout/Column.jsx";
import { Stack2 } from "../components/layout/Stack.jsx";
import { MutedCaptionBlock } from "../components/text/Muted.jsx";
import { PluginsUserSettingsSelect } from "../components/forms/PluginsUserSettingsSelect.jsx";
var ToolboxApi = ToolboxApiImport;
let text =
  "disabled:cursor-default disabled:bg-gray-200 disabled:text-neutral-400 bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-600 text-base sm:text-sm dark:placeholder:text-slate-400 px-3 py-2.5 focus:ring-blue-600 focus:ring-2 focus:ring-inset grow w-full border-none rounded-lg";
function PluginUserSettingsForm({
  userSettings,
  entries,
  onSave,
  readOnly,
  showInput = true,
}) {
  let [state, setState] = React.useState(entries),
    [flag, setFlag] = React.useState(false),
    handleClick = async () => {
      setFlag(true);
      try {
        await onSave(state);
      } catch (error) {
        console.error(error);
      }
      setFlag(false);
    };
  React.useEffect(() => {
    setState(entries);
  }, [entries]);
  let value = Object.keys(state).some((item) => state[item] !== entries[item]);
  return (
    <Column4>
      {0 === (userSettings || []).length ? (
        <p className="text-center text-slate-500 dark:text-slate-400 p-4">
          <Trans id="saqKEO" />
        </p>
      ) : null}
      <Stack2>
        {(userSettings || []).map((item, index) => (
          <Column2
            data-element-id="plugins-user-settings-item"
            data-element-key={item.name}
            key={index}
          >
            <div>
              <label
                className={joinClassNames(
                  "block text-sm font-medium leading-6",
                  item.required && !state[item.name]
                    ? "text-red-600 dark:text-red-400"
                    : "",
                )}
              >
                {item.label}
                {item.required ? " *" : ""}
              </label>
              {item.description ? (
                <MutedCaptionBlock>{item.description}</MutedCaptionBlock>
              ) : null}
            </div>
            {showInput ? (
              <ReactJsxRuntime.Fragment>
                {"enum" === item.type ? (
                  <PluginsUserSettingsSelect
                    id="model"
                    value={state[item.name]}
                    onChange={(event) => {
                      setState((previousState) => ({
                        ...previousState,
                        [item.name]: event.target.value,
                      }));
                    }}
                    disabled={flag || readOnly}
                  >
                    <option value={""}>
                      <Trans id="nMAlk3" />
                    </option>
                    {(item.values || []).map((item2, index2) => (
                      <option value={item2} key={index2}>
                        {item.valueLabels?.[item2] ?? item2}
                      </option>
                    ))}
                  </PluginsUserSettingsSelect>
                ) : "password" === item.type ||
                  (0, ToolboxApi.v)(entries[item.name]) ? (
                  <SecretInput
                    data-element-id="plugins-user-settings-secret-input"
                    type={item.type || "text"}
                    placeholder={item.placeholder || item.label}
                    className={text}
                    value={state[item.name]}
                    disabled={flag || readOnly}
                    onChange={(event) => {
                      setState((previousState) => ({
                        ...previousState,
                        [item.name]: event,
                      }));
                    }}
                  />
                ) : (
                  <input
                    data-element-id="plugins-user-settings-input"
                    type={item.type || "text"}
                    placeholder={item.placeholder || item.label}
                    className={text}
                    autoComplete="new-password"
                    data-1p-ignore={true}
                    data-lpignore="true"
                    value={state[item.name] || ""}
                    disabled={flag || readOnly}
                    onChange={(event) => {
                      let NumberResult =
                        "number" === item.type
                          ? Number(event.target.value)
                          : event.target.value;
                      setState((previousState) => ({
                        ...previousState,
                        [item.name]: NumberResult,
                      }));
                    }}
                  />
                )}
              </ReactJsxRuntime.Fragment>
            ) : null}
          </Column2>
        ))}
      </Stack2>
      {readOnly || 0 === (userSettings || []).length ? null : (
        <ThemedButton
          data-element-id="plugins-user-settings-save-button"
          onClick={handleClick}
          disabled={!value || flag || readOnly}
          type="submit"
          theme="blue"
          className="w-fit"
        >
          {flag ? <LoadingSpinner /> : null}
          <span>
            <Trans id="tfDRzk" />
          </span>
        </ThemedButton>
      )}
    </Column4>
  );
}
export { PluginUserSettingsForm };
