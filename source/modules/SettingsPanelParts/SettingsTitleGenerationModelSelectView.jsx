import "../SettingsPanel.jsx";
import { chatTitlePrompt } from "../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { SettingsTitleGenerationModelSelect } from "../components/forms/SettingsTitleGenerationModelSelect.jsx";
import { UnderlineButtonXs } from "../components/buttons/TextButtons.jsx";
import { SettingsTitleGenerationPromptTextarea } from "../components/forms/SettingsTitleGenerationPromptTextarea.jsx";
export function SettingsTitleGenerationModelSelectView({
  modelOptions,
  initialValues,
  onUpdate,
}) {
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(initialValues?.model || ""),
    [value, setValue] = React.useState(
      initialValues?.prompt || chatTitlePrompt,
    ),
    value2 = React.useMemo(
      () =>
        Object.fromEntries(
          modelOptions.map((modelOption) => [modelOption.id, modelOption]),
        ),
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
          <SettingsTitleGenerationModelSelect
            value={value2[state] ? state : ""}
            onChange={(event) => {
              setState(event.target.value);
              onUpdate("model", event.target.value);
            }}
          >
            <option value={""}>
              <Trans id="R9Khdg" />
            </option>
            {modelOptions.map((modelOption) => (
              <option value={modelOption.id} key={modelOption.id}>
                {modelOption.title}
              </option>
            ))}
          </SettingsTitleGenerationModelSelect>
        </div>
        <div className="mt-4 w-full space-y-1">
          <div className="text-sm space-x-1">
            <span>
              <Trans id="p7xApR" />
            </span>
            {value !== chatTitlePrompt ? (
              <UnderlineButtonXs
                data-element-id="settings-title-generation-reset-button"
                onClick={() => {
                  setValue(chatTitlePrompt);
                  onUpdate("prompt", chatTitlePrompt);
                }}
              >
                (<Trans id="L-rMC9" />)
              </UnderlineButtonXs>
            ) : null}
          </div>
          <SettingsTitleGenerationPromptTextarea
            type="text"
            value={value}
            onChange={(event) => {
              setValue(event.target.value);
              onUpdate("prompt", event.target.value);
            }}
            placeholder={_({
              id: "RZceWA",
            })}
          />
        </div>
      </div>
    </details>
  );
}
