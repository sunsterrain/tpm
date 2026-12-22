import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
import { Field } from "../components/ui/Field.jsx";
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
    <Stack layout="column" gap="4">
      {(userSettings || []).length === 0 ? (
        <Text as="p" layout="center" tone="soft" padding="4">
          <Trans id="saqKEO" />
        </Text>
      ) : null}
      <Stack space="2">
        {(userSettings || []).map((item, index) => (
          <Stack
            data-element-id="plugins-user-settings-item"
            data-element-key={item.name}
            layout="column"
            gap="2"
            key={index}
          >
            <div>
              <FieldLabel
                scale="sm"
                weight="medium"
                layout="block"
                leading="6"
                className={joinClassNames(
                  item.required && !state[item.name]
                    ? "text-red-600 dark:text-red-400"
                    : "",
                )}
              >
                {item.label}
                {item.required ? " *" : ""}
              </FieldLabel>
              {item.description ? (
                <MutedCaptionBlock>{item.description}</MutedCaptionBlock>
              ) : null}
            </div>
            {showInput ? (
              <ReactJsxRuntime.Fragment>
                {item.type === "enum" ? (
                  <Field
                    as="select"
                    data-element-id="plugins-user-settings-select"
                    id="model"
                    variant="inset"
                    scale="selectTall"
                    rounded="lg"
                    layout="plain"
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
                  </Field>
                ) : item.type === "password" ||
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
                        item.type === "number"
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
          </Stack>
        ))}
      </Stack>
      {readOnly || (userSettings || []).length === 0 ? null : (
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
    </Stack>
  );
}
export { PluginUserSettingsForm };
