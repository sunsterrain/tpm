import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../../icons/WarningTriangleIcon.jsx";
import { StyledTextInput } from "../../ui/StyledTextInput.jsx";
import { useEffect, useId, useRef, useState } from "react";
import "../MfaProofForm.jsx";
import { joinClassNames } from "../../ui/joinClassNames.jsx";
import "../../ChatUtilities.jsx";
import { ERROR_NOTICE_CLASS } from "../../ui/AccountFormStyles.jsx";
import { FormLabel } from "../../components/ui/FormLabel.jsx";
import { MutedText } from "../../components/ui/MutedText.jsx";
import { PASSKEY_NAME_MAX_LENGTH } from "../MfaVerificationForm.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../components/ui/Stack.jsx";
import { Column } from "../../components/ui/Column.jsx";
import { Row } from "../../components/ui/Row.jsx";
export function UserSecurityPasskeyNameForm({
  initialName,
  submitLabel,
  cancelLabel,
  onSubmit,
  onCancel,
  loading,
  error,
}) {
  const [initialName2, setInitialName2] = useState(initialName || "");
  const styledTextInputRef = useRef(null);
  const id = useId();
  const hintID = useId();
  const errorID = useId();
  const trimmed = initialName2.trim();
  const matches =
    trimmed.length > 0 && trimmed.length <= PASSKEY_NAME_MAX_LENGTH;
  useEffect(() => {
    styledTextInputRef.current?.focus();
    styledTextInputRef.current?.select();
  }, [error]);
  return (
    <Column
      as="form"
      data-element-id="user-security-passkey-name-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (matches && !loading) {
          onSubmit({
            name: trimmed,
          });
        }
      }}
      noValidate={true}
      gap="2"
    >
      <FormLabel htmlFor={id}>
        <Trans id="6YtxFj" /* Name */ />
      </FormLabel>
      <MutedText id={hintID}>
        <Trans
          id="J2UgiK" /* Name it after the device or key, so you can tell it apart. */
        />
      </MutedText>
      <StyledTextInput
        data-element-id="user-security-passkey-name-input"
        ref={styledTextInputRef}
        id={id}
        maxLength={PASSKEY_NAME_MAX_LENGTH}
        autoComplete="off"
        aria-describedby={error ? `${hintID} ${errorID}` : hintID}
        aria-invalid={!!error || undefined}
        className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full text-base"
        value={initialName2}
        readOnly={loading}
        onChange={(event) => setInitialName2(event.target.value)}
      />
      {error ? (
        <Row
          id={errorID}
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
