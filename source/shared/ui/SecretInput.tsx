import { Button } from "./Button.tsx";
import { tooltip } from "./tooltip.ts";
import { EyeIcon } from "../icons/EyeIcon.tsx";
import { EyeOffIcon } from "../icons/EyeOffIcon.tsx";
import { TrashIcon } from "../icons/TrashIcon.tsx";
import { useLingui, Trans } from "@lingui/react";
import { useState, type ComponentProps } from "react";
import { isMaskedSecret, getMaskedSecretSuffix } from "../utils/maskedSecrets.ts";
import { joinClassNames } from "../utils/joinClassNames.ts";

const buttonClassName =
  "-my-1 p-1 text-slate-500 hover:text-slate-700 dark:text-slate-400 dark:hover:text-slate-200 disabled:opacity-50";

type SecretInputProps = Omit<
  ComponentProps<"input">,
  "value" | "onChange" | "type" | "placeholder" | "className" | "required" | "disabled"
> & {
  value?: string;
  onChange?: (event: string) => void;
  type?: string;
  placeholder?: string;
  className: string | undefined;
  required?: boolean;
  disabled?: boolean;
};

export function SecretInput({
  value: lastSentValue,
  onChange,
  type = "password",
  placeholder,
  className,
  required,
  disabled,
  ...rest
}: SecretInputProps) {
  const { _: translate } = useLingui();
  const [showEyeOffIcon, setShowEyeOffIcon] = useState(false);
  const [draft, setDraft] = useState<any>(null);
  const isMasked = isMaskedSecret(lastSentValue);
  const autoFocus = draft !== null && draft.lastSentValue === lastSentValue;
  const isRevealable = type === "password" && !!lastSentValue && !isMasked;
  return isMasked && !autoFocus ? (
    <div
      data-element-id={(rest as any)["data-element-id"]}
      className={`flex items-center gap-3 ${className ?? ""}`}
    >
      <span className="grow truncate">••••••••{getMaskedSecretSuffix(lastSentValue)}</span>
      <Button
        data-element-id="secret-input-change-button"
        type="button"
        variant="linkHover"
        className="font-medium text-sm disabled:opacity-50 dark:hover:text-blue-300"
        onClick={() =>
          setDraft({
            storedValue: lastSentValue,
            lastSentValue,
          })
        }
        disabled={disabled}
      >
        <Trans id="Change" />
      </Button>
      {required ? null : (
        <button
          data-element-id="secret-input-remove-button"
          type="button"
          className={buttonClassName}
          onClick={() => onChange!("")}
          disabled={disabled}
          aria-label={translate("Remove saved value")}
          {...tooltip(translate("Remove saved value"))}
        >
          <TrashIcon width="16px" height="16px" />
        </button>
      )}
    </div>
  ) : (
    <div
      data-element-id="secret-input-field-panel"
      data-element-key={(rest as any)["data-element-id"]}
      className="relative w-full"
      dir="ltr"
    >
      <input
        {...rest}
        autoFocus={autoFocus}
        type={isRevealable && showEyeOffIcon ? "text" : type}
        autoComplete="new-password"
        data-1p-ignore={true}
        data-lpignore="true"
        className={joinClassNames(className, autoFocus ? "pe-28" : isRevealable ? "pe-12" : "")}
        placeholder={placeholder}
        required={!isMasked && required}
        disabled={disabled}
        value={isMasked ? "" : lastSentValue || ""}
        onChange={(event) => {
          const updateSecret = (nextValue: string) => {
            if (!autoFocus) {
              onChange!(nextValue);
              return;
            }
            const lastSentValue = nextValue || draft.storedValue;
            setDraft({
              ...draft,
              lastSentValue,
            });
            onChange!(lastSentValue);
          };
          return updateSecret(event.target.value);
        }}
      />
      <div className="flex items-center absolute inset-y-0 end-4 gap-2">
        {isRevealable ? (
          <button
            data-element-id="secret-input-reveal-button"
            type="button"
            className={buttonClassName}
            onClick={() => setShowEyeOffIcon(!showEyeOffIcon)}
            {...tooltip(
              translate(
                showEyeOffIcon
                  ? {
                      id: "Hide",
                    }
                  : {
                      id: "Show",
                    },
              ),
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
          <Button
            data-element-id="secret-input-cancel-button"
            type="button"
            variant="linkHover"
            className="font-medium text-sm disabled:opacity-50 dark:hover:text-blue-300"
            onClick={() => {
              setDraft(null);
              onChange!(draft.storedValue);
            }}
            disabled={disabled}
          >
            <Trans id="Cancel" />
          </Button>
        ) : null}
      </div>
    </div>
  );
}
