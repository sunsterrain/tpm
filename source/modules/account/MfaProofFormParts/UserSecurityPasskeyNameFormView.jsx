import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import * as React from "react";
import "../MfaProofForm.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import {
  FIELD_LABEL_CLASS,
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
} from "../../ui/AccountFormStyles.jsx";
import { PASSKEY_NAME_MAX_LENGTH } from "../MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
export function UserSecurityPasskeyNameFormView({
  initialName,
  submitLabel,
  cancelLabel,
  onSubmit,
  onCancel,
  loading,
  error,
}) {
  let [g, j] = React.useState(initialName || ""),
    v = React.useRef(null),
    y = React.useId(),
    w = React.useId(),
    k = React.useId(),
    N = g.trim(),
    C = N.length > 0 && N.length <= PASSKEY_NAME_MAX_LENGTH;
  React.useEffect(() => {
    v.current?.focus();
    v.current?.select();
  }, [error]);
  return (
    <form
      data-element-id="user-security-passkey-name-form"
      onSubmit={(e) => {
        e.preventDefault();
        C &&
          !loading &&
          onSubmit({
            name: N,
          });
      }}
      noValidate={true}
      className="flex flex-col gap-2"
    >
      <label htmlFor={y} className={FIELD_LABEL_CLASS}>
        <Trans id="6YtxFj" />
      </label>
      <div id={w} className={MUTED_TEXT_CLASS}>
        <Trans id="J2UgiK" />
      </div>
      <StyledTextInput
        data-element-id="user-security-passkey-name-input"
        ref={v}
        id={y}
        maxLength={PASSKEY_NAME_MAX_LENGTH}
        autoComplete="off"
        aria-describedby={error ? `${w} ${k}` : w}
        aria-invalid={!!error || void 0}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full text-base"
        value={g}
        readOnly={loading}
        onChange={(e) => j(e.target.value)}
      />
      {error ? (
        <div
          id={k}
          role="alert"
          className={joinClassNames(
            ERROR_NOTICE_CLASS,
            "mt-2 flex items-start gap-2",
          )}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <div className="min-w-0 flex-1">{error}</div>
        </div>
      ) : null}
      <div className="mt-2 flex flex-col-reverse gap-2 sm:flex-row sm:justify-end">
        {onCancel ? (
          <ThemedButton
            data-element-id="user-security-passkey-name-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={loading}
          >
            {cancelLabel}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="user-security-passkey-name-save-button"
          type="submit"
          disabled={loading || !C}
        >
          {loading ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
      </div>
    </form>
  );
}
