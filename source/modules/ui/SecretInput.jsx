import { EyeIcon } from "../icons/EyeIcon.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
var ToolboxApi = ToolboxApiImport;
let text =
    "-my-1 p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50",
  text2 =
    "text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 disabled:opacity-50";
export function SecretInput({
  value,
  onChange,
  type = "password",
  placeholder,
  className,
  required,
  disabled,
  ...rest
}) {
  let { _: _ } = useLingui(),
    [flag, setFlag] = React.useState(false),
    [state, setState] = React.useState(null),
    value2 = (0, ToolboxApi.v)(value),
    autoFocus = state !== null && state.lastSentValue === value,
    matches = type === "password" && !!value && !value2;
  return value2 && !autoFocus ? (
    <Stack
      data-element-id={rest["data-element-id"]}
      layout="row"
      align="center"
      gap="3"
      className={joinClassNames(className)}
    >
      <Text className="grow" truncate>
        ••••••••{(0, ToolboxApi.a)(value)}
      </Text>
      <button
        data-element-id="secret-input-change-button"
        type="button"
        className={text2}
        onClick={() =>
          setState({
            storedValue: value,
            lastSentValue: value,
          })
        }
        disabled={disabled}
      >
        <Trans id="o-XJ9D" />
      </button>
      {required ? null : (
        <button
          data-element-id="secret-input-remove-button"
          type="button"
          className={text}
          onClick={() => onChange("")}
          disabled={disabled}
          aria-label={_({
            id: "y2FLm7",
          })}
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "y2FLm7",
          })}
        >
          <TrashIcon width="16px" height="16px" />
        </button>
      )}
    </Stack>
  ) : (
    <Stack
      data-element-id="secret-input-field-panel"
      data-element-key={rest["data-element-id"]}
      position="relative"
      fullWidth
      dir="ltr"
    >
      <input
        {...rest}
        autoFocus={autoFocus}
        type={matches && flag ? "text" : type}
        autoComplete="new-password"
        data-1p-ignore={true}
        data-lpignore="true"
        className={joinClassNames(
          className,
          autoFocus ? "pe-28" : matches ? "pe-12" : "",
        )}
        placeholder={placeholder}
        required={!value2 && required}
        disabled={disabled}
        value={value2 ? "" : value || ""}
        onChange={(event) =>
          ((value3) => {
            if (!autoFocus) return void onChange(value3);
            let value4 = value3 || state.storedValue;
            setState({
              ...state,
              lastSentValue: value4,
            });
            onChange(value4);
          })(event.target.value)
        }
      />
      <Stack
        position="absolute"
        className="inset-y-0 end-4"
        layout="row"
        align="center"
        gap="2"
      >
        {matches ? (
          <button
            data-element-id="secret-input-reveal-button"
            type="button"
            className={text}
            onClick={() => setFlag(!flag)}
            data-tooltip-id="global"
            data-tooltip-content={_(
              flag
                ? {
                    id: "vLyv1R",
                  }
                : {
                    id: "8vETh9",
                  },
            )}
          >
            {flag ? (
              <EyeOffIcon width="16px" height="16px" />
            ) : (
              <EyeIcon width="16px" height="16px" />
            )}
          </button>
        ) : null}
        {autoFocus ? (
          <button
            data-element-id="secret-input-cancel-button"
            type="button"
            className={text2}
            onClick={() => {
              setState(null);
              onChange(state.storedValue);
            }}
            disabled={disabled}
          >
            <Trans id="dEgA5A" />
          </button>
        ) : null}
      </Stack>
    </Stack>
  );
}
