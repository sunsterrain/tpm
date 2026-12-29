import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";

import { Trans } from "@lingui/react";

import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { i18n } from "@lingui/core";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { UnlockIcon } from "../../shared/icons/UnlockIcon.tsx";

import type { Dispatch, RefObject, SetStateAction } from "react";

interface DecryptKeysFormProps {
  handleForEach: () => void;
  id: string;
  password: string;
  setPassword: Dispatch<SetStateAction<string>>;
  passwordInputRef: RefObject<any>;
  errorMessage: string;
  handleConfirmed: () => Promise<void>;
}

export function DecryptKeysForm({
  handleForEach,
  id,
  password,
  setPassword,
  passwordInputRef,
  errorMessage,
  handleConfirmed,
}: DecryptKeysFormProps) {
  return (
    <form
      data-element-id="api-keys-decrypt-form"
      onSubmit={(event) => {
        event.preventDefault();
        handleForEach();
      }}
    >
      <h2 id={id} className="text-center text-xl font-semibold text-slate-900 dark:text-white">
        <Trans id="Enter password" />
      </h2>
      <div className="text-center mt-1 text-slate-600 dark:text-slate-400 text-sm">
        <Trans id="To unlock your API Key" />
      </div>
      <div className="mt-4 space-y-4">
        <StyledTextInput
          data-element-id="api-keys-decrypt-password-input"
          type="password"
          placeholder={i18n._("Enter password")}
          value={password}
          autoComplete="off"
          aria-labelledby={id}
          onChange={(event) => setPassword(event.target.value)}
          ref={passwordInputRef}
        />
        {errorMessage ? <ErrorNotice role="alert">{errorMessage}</ErrorNotice> : null}
        <ThemedButton
          icon={<UnlockIcon className="w-4 h-4" />}
          data-element-id="api-keys-decrypt-unlock-button"
          type="submit"
          disabled={!password}
          className="w-full"
        >
          <Trans id="Unlock" />
        </ThemedButton>
        <div className="text-center text-slate-600 dark:text-slate-400 text-sm">
          <Trans id="If you forgot your password, you can clear your API Key and password, then enter your API Key again." />
        </div>
        <div className="flex justify-center">
          <DangerConfirmationButton
            data-element-id="api-keys-decrypt-reset-button"
            onConfirmed={handleConfirmed}
            confirmText={() => (
              <span>
                <Trans id="Are you sure?" />
              </span>
            )}
          >
            <span>
              <Trans id="Clear API Key and Password" />
            </span>
          </DangerConfirmationButton>
        </div>
      </div>
    </form>
  );
}
