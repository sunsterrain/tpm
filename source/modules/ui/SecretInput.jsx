import { EyeIcon } from "../icons/EyeIcon.jsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.jsx";
import { TrashIcon } from "../icons/TrashIcon.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useState } from "react";
import { isMaskedSecret, getMaskedSecretSuffix } from "../Toolbox.jsx";
import { joinClassNames } from "./joinClassNames.jsx";
import "../ChatUtilities.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Text } from "../components/ui/Text.jsx";
const buttonClassName =
  "-my-1 p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50";
const buttonClassName2 =
  "text-sm font-medium text-blue-600 hover:text-blue-700 dark:text-blue-400 dark:hover:text-blue-300 disabled:opacity-50";
export function SecretInput({
  value: lastSentValue,
  onChange,
  type = "password",
  placeholder,
  className,
  required,
  disabled,
  ...rest
}) {
  const { _ } = useLingui();
  const [showEyeOffIcon, setShowEyeOffIcon] = useState(false);
  const [draft, setDraft] = useState(null);
  const isMasked = isMaskedSecret(lastSentValue);
  const autoFocus = draft !== null && draft.lastSentValue === lastSentValue;
  const matches = type === "password" && !!lastSentValue && !isMasked;
  return isMasked && !autoFocus ? (
    <Stack
      data-element-id={rest["data-element-id"]}
      layout="row"
      align="center"
      gap="3"
      className={joinClassNames(className)}
    >
      <Text growToFill truncate>
        ••••••••{getMaskedSecretSuffix(lastSentValue)}
      </Text>
      <button
        data-element-id="secret-input-change-button"
        type="button"
        className={buttonClassName2}
        onClick={() =>
          setDraft({
            storedValue: lastSentValue,
            lastSentValue,
          })
        }
        disabled={disabled}
      >
        <Trans id="o-XJ9D" /* Change */ />
      </button>
      {required ? null : (
        <button
          data-element-id="secret-input-remove-button"
          type="button"
          className={buttonClassName}
          onClick={() => onChange("")}
          disabled={disabled}
          aria-label={_({
            id: "y2FLm7" /* Remove saved value */,
          })}
          data-tooltip-id="global"
          data-tooltip-content={_({
            id: "y2FLm7" /* Remove saved value */,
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
        type={matches && showEyeOffIcon ? "text" : type}
        autoComplete="new-password"
        data-1p-ignore={true}
        data-lpignore="true"
        className={joinClassNames(
          className,
          autoFocus ? "pe-28" : matches ? "pe-12" : "",
        )}
        placeholder={placeholder}
        required={!isMasked && required}
        disabled={disabled}
        value={isMasked ? "" : lastSentValue || ""}
        onChange={(event) => {
          const updateSecret = (nextValue) => {
            if (!autoFocus) {
              onChange(nextValue);
              return;
            }
            const lastSentValue = nextValue || draft.storedValue;
            setDraft({
              ...draft,
              lastSentValue,
            });
            onChange(lastSentValue);
          };
          return updateSecret(event.target.value);
        }}
      />
      <Row position="absolute" edges="row" className="end-4" gap="2">
        {matches ? (
          <button
            data-element-id="secret-input-reveal-button"
            type="button"
            className={buttonClassName}
            onClick={() => setShowEyeOffIcon(!showEyeOffIcon)}
            data-tooltip-id="global"
            data-tooltip-content={_(
              showEyeOffIcon
                ? {
                    id: "vLyv1R" /* Hide */,
                  }
                : {
                    id: "8vETh9" /* Show */,
                  },
            )}
          >
            {showEyeOffIcon ? (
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
            className={buttonClassName2}
            onClick={() => {
              setDraft(null);
              onChange(draft.storedValue);
            }}
            disabled={disabled}
          >
            <Trans id="dEgA5A" /* Cancel */ />
          </button>
        ) : null}
      </Row>
    </Stack>
  );
}
