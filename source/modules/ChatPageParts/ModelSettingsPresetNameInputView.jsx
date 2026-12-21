import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { PencilLineIcon } from "../ChatStorage.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { ModelSettingsPresetNameInput } from "../components/forms/ModelSettingsPresetNameInput.jsx";
import { ModelSettingsPresetRenameButton } from "../components/buttons/ModelSettingsPresetRenameButton.jsx";
import { ModelSettingsPresetSaveButton } from "../components/buttons/ModelSettingsPresetSaveButton.jsx";
export function ModelSettingsPresetNameInputView({
  existingPreset,
  onSave,
  onRename,
}) {
  let [state, setState] = React.useState(!1),
    [value, setValue] = React.useState(""),
    handleBlur = () => {
      setState(!1);
      setValue("");
    };
  return existingPreset ? (
    <div className="flex items-center gap-2 text-sm text-slate-600 dark:text-slate-400">
      {state ? (
        <ModelSettingsPresetNameInput
          autoFocus={!0}
          value={value}
          onChange={(event) => {
            setValue(event.target.value);
          }}
          onBlur={handleBlur}
          onKeyDown={(event) => {
            event.stopPropagation();
            if ("Enter" === event.key) {
              let value2;
              (value2 = value.trim()) && onRename?.(value2);
              handleBlur();
              event.preventDefault();
              event.stopPropagation();
            }
            if ("Escape" === event.key) {
              handleBlur();
              event.preventDefault();
              event.stopPropagation();
            }
          }}
        />
      ) : (
        <ReactJsxRuntime.Fragment>
          <span className="truncate">{existingPreset.name}</span>
          <ModelSettingsPresetRenameButton
            type="button"
            data-tooltip-id="global"
            data-tooltip-content={i18n._({
              id: "D75sQI",
            })}
            onClick={() => {
              if (existingPreset) {
                setState(!0);
                setValue(existingPreset.name || "");
              }
            }}
            aria-label={i18n._({
              id: "D75sQI",
            })}
          >
            <PencilLineIcon className="w-4 h-4" />
          </ModelSettingsPresetRenameButton>
        </ReactJsxRuntime.Fragment>
      )}
    </div>
  ) : (
    <ModelSettingsPresetSaveButton onClick={onSave}>
      <PlusIcon className="w-4 h-4" />
      <Trans id="n818DK" />
    </ModelSettingsPresetSaveButton>
  );
}
