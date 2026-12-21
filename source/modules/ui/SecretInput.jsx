import { EyeIcon } from "../icons/EyeIcon.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import "react/jsx-runtime";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { ToolboxApi as ToolboxApiImport } from "../Toolbox.jsx";
import { joinClassNames } from "../ChatUtilities.jsx";
var ToolboxApi = ToolboxApiImport;
let u =
    "-my-1 p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50",
  d =
    "text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 disabled:opacity-50";
export function SecretInput({
  value,
  onChange,
  type = "password",
  placeholder,
  className,
  required,
  disabled,
  ...w
}) {
  let { _: g } = useLingui(),
    [v, b] = React.useState(false),
    [y, k] = React.useState(null),
    j = (0, ToolboxApi.v)(value),
    C = null !== y && y.lastSentValue === value,
    S = "password" === type && !!value && !j;
  return j && !C ? (
    <div
      data-element-id={w["data-element-id"]}
      className={joinClassNames(className, "flex items-center gap-3")}
    >
      <span className="grow truncate">••••••••{(0, ToolboxApi.a)(value)}</span>
      <button
        data-element-id="secret-input-change-button"
        type="button"
        className={d}
        onClick={() =>
          k({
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
          className={u}
          onClick={() => onChange("")}
          disabled={disabled}
          aria-label={g({
            id: "y2FLm7",
          })}
          data-tooltip-id="global"
          data-tooltip-content={g({
            id: "y2FLm7",
          })}
        >
          <TrashIcon width="16px" height="16px" />
        </button>
      )}
    </div>
  ) : (
    <div
      data-element-id="secret-input-field-panel"
      data-element-key={w["data-element-id"]}
      className="relative w-full"
      dir="ltr"
    >
      <input
        {...w}
        autoFocus={C}
        type={S && v ? "text" : type}
        autoComplete="new-password"
        data-1p-ignore={true}
        data-lpignore="true"
        className={joinClassNames(className, C ? "pe-28" : S ? "pe-12" : "")}
        placeholder={placeholder}
        required={!j && required}
        disabled={disabled}
        value={j ? "" : value || ""}
        onChange={(e) =>
          ((e) => {
            if (!C) return void onChange(e);
            let t = e || y.storedValue;
            k({
              ...y,
              lastSentValue: t,
            });
            onChange(t);
          })(e.target.value)
        }
      />
      <div className="absolute inset-y-0 end-4 flex items-center gap-2">
        {S ? (
          <button
            data-element-id="secret-input-reveal-button"
            type="button"
            className={u}
            onClick={() => b(!v)}
            data-tooltip-id="global"
            data-tooltip-content={g(
              v
                ? {
                    id: "vLyv1R",
                  }
                : {
                    id: "8vETh9",
                  },
            )}
          >
            {v ? (
              <EyeOffIcon width="16px" height="16px" />
            ) : (
              <EyeIcon width="16px" height="16px" />
            )}
          </button>
        ) : null}
        {C ? (
          <button
            data-element-id="secret-input-cancel-button"
            type="button"
            className={d}
            onClick={() => {
              k(null);
              onChange(y.storedValue);
            }}
            disabled={disabled}
          >
            <Trans id="dEgA5A" />
          </button>
        ) : null}
      </div>
    </div>
  );
}
