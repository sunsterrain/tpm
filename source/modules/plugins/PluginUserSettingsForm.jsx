import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { SecretInput } from "../ui/SecretInput.jsx";
import "react/jsx-runtime";
import { Trans } from "@lingui/react";
import * as React from "react";
import { isMaskedSecret } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { FieldLabel } from "../components/ui/FieldLabel.jsx";
import { MutedCaptionBlock } from "../components/common/MutedCaptionBlock.jsx";
import { SelectField } from "../components/ui/SelectField.jsx";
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
    <Column gap="4">
      {(userSettings || []).length === 0 ? (
        <Paragraph layout="center" tone="soft" padding="4">
          <Trans id="saqKEO" />
        </Paragraph>
      ) : null}
      <Stack space="2">
        {(userSettings || []).map((item, index) => (
          <Column
            data-element-id="plugins-user-settings-item"
            data-element-key={item.name}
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
              <>
                {item.type === "enum" ? (
                  <SelectField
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
                  </SelectField>
                ) : item.type === "password" ||
                  isMaskedSecret(entries[item.name]) ? (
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
              </>
            ) : null}
          </Column>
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
    </Column>
  );
}
export { PluginUserSettingsForm };
