import * as React from "react";
import * as ReactJsxRuntime from "react/jsx-runtime";
import "../ChatPage.jsx";
import { PlusIcon } from "../ChatStorage.jsx";
import { PencilLineIcon } from "../ChatStorage.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Button } from "../components/ui/Button.jsx";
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
    <Stack
      layout="row"
      align="center"
      gap="2"
      textSize="sm"
      className="text-slate-600 dark:text-slate-400"
    >
      {state ? (
        <input
          data-element-id="model-settings-preset-name-input"
          autoFocus={!0}
          className="bg-transparent border-0 rounded-md px-2 py-1 text-sm text-slate-900 dark:text-white w-full max-w-[220px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-600 focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-offset-[--main-dark-popup-color]"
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
          <Text as="span" truncate>
            {existingPreset.name}
          </Text>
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
                setState(!0);
                setValue(existingPreset.name || "");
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
    </Stack>
  ) : (
    <Button
      data-element-id="model-settings-preset-save-button"
      variant="linkSoft"
      layout="inlineRow"
      gap="1"
      scale="sm"
      className="focus-visible:outline-blue-600"
      onClick={onSave}
    >
      <PlusIcon className="w-4 h-4" />
      <Trans id="n818DK" />
    </Button>
  );
}
