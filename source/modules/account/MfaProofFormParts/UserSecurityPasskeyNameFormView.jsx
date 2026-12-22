import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import * as React from "react";
import "../MfaProofForm.jsx";
import { joinClassNames } from "../../ChatUtilities.jsx";
import { ERROR_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";
import { FormLabel } from "../../components/ui/FormLabel.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { PASSKEY_NAME_MAX_LENGTH } from "../MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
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
    <Column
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
      gap="2"
    >
      <FormLabel htmlFor={value2}>
        <Trans id="6YtxFj" />
      </FormLabel>
      <MutedText id={value3}>
        <Trans id="J2UgiK" />
      </MutedText>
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
        <Row
          id={value4}
          role="alert"
          align="start"
          gap="2"
          mt="2"
          className={joinClassNames(ERROR_NOTICE_CLASS)}
        >
          <WarningTriangleIcon className="mt-0.5 h-4 w-4 shrink-0" />
          <Stack minZero grow>
            {error}
          </Stack>
        </Row>
      ) : null}
      <Row
        mt="2"
        className="flex-col-reverse"
        gap="2"
        responsiveRow
        extraClassName="sm:justify-end"
        align="none"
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
      </Row>
    </Column>
  );
}
