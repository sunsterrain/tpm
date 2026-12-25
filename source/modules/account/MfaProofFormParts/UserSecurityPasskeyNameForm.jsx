import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../../ui/ThemedButton.jsx";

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
import { DialogButtonRow } from "../../components/layout/DialogButtonRow.jsx";
import { InlineWarningIcon } from "../../components/icons/InlineWarningIcon.jsx";
import { UserSecurityPasskeyNameInputStyledText } from "./UserSecurityPasskeyNameFormElements.jsx";
export function UserSecurityPasskeyNameForm({
  initialName,
  submitLabel,
  cancelLabel,
  onSubmit,
  onCancel,
  loading: readOnly,
  error,
}) {
  const [inputText, setInputText] = useState(initialName || "");
  const styledTextInputRef = useRef(null);
  const id = useId();
  const hintID = useId();
  const errorID = useId();
  const trimmed = inputText.trim();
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
        if (matches && !readOnly) {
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
      <UserSecurityPasskeyNameInputStyledText
        data-element-id="user-security-passkey-name-input"
        ref={styledTextInputRef}
        id={id}
        maxLength={PASSKEY_NAME_MAX_LENGTH}
        autoComplete="off"
        aria-describedby={error ? `${hintID} ${errorID}` : hintID}
        aria-invalid={!!error || undefined}
        value={inputText}
        readOnly={readOnly}
        onChange={(event) => setInputText(event.target.value)}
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
          <InlineWarningIcon />
          <Stack minZero grow>
            {error}
          </Stack>
        </Row>
      ) : null}
      <DialogButtonRow mt="2">
        {onCancel ? (
          <ThemedButton
            data-element-id="user-security-passkey-name-cancel-button"
            theme="light-slate"
            onClick={onCancel}
            disabled={readOnly}
          >
            {cancelLabel}
          </ThemedButton>
        ) : null}
        <ThemedButton
          data-element-id="user-security-passkey-name-save-button"
          type="submit"
          disabled={readOnly || !matches}
        >
          {readOnly ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
      </DialogButtonRow>
    </Column>
  );
}
