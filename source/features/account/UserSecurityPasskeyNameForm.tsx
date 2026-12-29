import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import {
  useEffect,
  useId,
  useRef,
  useState,
  type MouseEvent,
  type ReactNode,
  type ComponentProps,
} from "react";
import { FormLabel } from "../../shared/ui/FormLabel.tsx";

import { PASSKEY_NAME_MAX_LENGTH } from "../authentication/MfaVerificationForm.tsx";
import { Trans } from "@lingui/react";

import { DialogButtonRow } from "../../shared/ui/layout/DialogButtonRow.tsx";
import { InlineWarningIcon } from "../../shared/ui/icons/InlineWarningIcon.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";

function PasskeyNameInput(props: Omit<ComponentProps<"input">, "value"> & { value?: any }) {
  return (
    <StyledTextInput
      className="bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-400 px-4 focus:ring-blue-600 focus:ring-2 grow border-none rounded-xl h-11 w-full text-base"
      {...props}
    />
  );
}

interface UserSecurityPasskeyNameFormProps {
  initialName: string | RegExp;
  submitLabel: string;
  cancelLabel: string;
  onSubmit: (value: { name: string }) => void;
  onCancel: (event: MouseEvent<any>) => void;
  readOnly: boolean;
  error: ReactNode;
}

export function UserSecurityPasskeyNameForm({
  initialName,
  submitLabel,
  cancelLabel,
  onSubmit,
  onCancel,
  readOnly,
  error,
}: UserSecurityPasskeyNameFormProps) {
  const [inputText, setInputText] = useState(initialName || "");
  const passkeyNameInputRef = useRef<HTMLInputElement | null>(null);
  const id = useId();
  const hintID = useId();
  const errorID = useId();
  const trimmed = (inputText as any).trim();
  const isValidName = trimmed.length > 0 && trimmed.length <= PASSKEY_NAME_MAX_LENGTH;
  useEffect(() => {
    passkeyNameInputRef.current?.focus();
    passkeyNameInputRef.current?.select();
  }, [error]);
  return (
    <form
      data-element-id="user-security-passkey-name-form"
      onSubmit={(event) => {
        event.preventDefault();
        if (isValidName && !readOnly) {
          onSubmit({
            name: trimmed,
          });
        }
      }}
      noValidate={true}
      className="flex flex-col gap-2"
    >
      <FormLabel htmlFor={id}>
        <Trans id="Name" />
      </FormLabel>
      <div className="text-sm text-slate-600 dark:text-slate-400" id={hintID}>
        <Trans id="Name it after the device or key, so you can tell it apart." />
      </div>
      <PasskeyNameInput
        data-element-id="user-security-passkey-name-input"
        ref={passkeyNameInputRef}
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
        <div
          id={errorID}
          role="alert"
          className="flex items-start gap-2 mt-2 rounded-lg bg-red-50 dark:bg-red-500/10 px-3 py-2 text-sm text-red-700 dark:text-red-400"
        >
          <InlineWarningIcon />
          <div className="min-w-0 flex-1">{error}</div>
        </div>
      ) : null}
      <DialogButtonRow className="mt-2">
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
          disabled={readOnly || !isValidName}
        >
          {readOnly ? <LoadingSpinner /> : null}
          {submitLabel}
        </ThemedButton>
      </DialogButtonRow>
    </form>
  );
}
