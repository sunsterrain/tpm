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
import { Stack } from "../../components/ui/Stack.jsx";
export function UserSecurityPasskeyNameFormView({
  initialName,
  submitLabel,
  cancelLabel,
  onSubmit,
  onCancel,
  loading,
  error,
}) {
  let [value, setValue] = React.useState(initialName || ""),
    ref = React.useRef(null),
    value2 = React.useId(),
    value3 = React.useId(),
    value4 = React.useId(),
    trimmed = value.trim(),
    matches = trimmed.length > 0 && trimmed.length <= PASSKEY_NAME_MAX_LENGTH;
  React.useEffect(() => {
    ref.current?.focus();
    ref.current?.select();
  }, [error]);
  return (
    <Stack
      as="form"
      data-element-id="user-security-passkey-name-form"
      onSubmit={(event) => {
        event.preventDefault();
        matches &&
          !loading &&
          onSubmit({
            name: trimmed,
          });
      }}
      noValidate={true}
      layout="column"
      gap="2"
    >
      <label htmlFor={value2} className={FIELD_LABEL_CLASS}>
        <Trans id="6YtxFj" />
      </label>
      <div id={value3} className={MUTED_TEXT_CLASS}>
        <Trans id="J2UgiK" />
      </div>
      <StyledTextInput
        data-element-id="user-security-passkey-name-input"
        ref={ref}
        id={value2}
        maxLength={PASSKEY_NAME_MAX_LENGTH}
        autoComplete="off"
        aria-describedby={error ? `${value3} ${value4}` : value3}
        aria-invalid={!!error || undefined}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full text-base"
        value={value}
        readOnly={loading}
        onChange={(event) => setValue(event.target.value)}
      />
      {error ? (
        <Stack
          id={value4}
          role="alert"
          layout="row"
          align="start"
          gap="2"
          mt="2"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack minZero grow>
            {error}
          </Stack>
        </Stack>
      ) : null}
      <Stack
        mt="2"
        layout="row"
        className="flex-col-reverse"
        gap="2"
        responsiveRow
        extraClassName="sm:justify-end"
      >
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
          disabled={loading || !matches}
        >
          {loading ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
      </Stack>
    </Stack>
  );
}
