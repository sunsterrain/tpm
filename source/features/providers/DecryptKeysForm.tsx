import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";

import { Trans } from "@lingui/react";

import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { i18n } from "@lingui/core";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { UnlockIcon } from "../../shared/icons/UnlockIcon.tsx";

import type { Dispatch, RefObject, SetStateAction } from "react";
import { Notice } from "../../shared/ui/Notice.tsx";
import { HelpText } from "../../shared/ui/HelpText.tsx";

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
      <HelpText as="div" className="text-center mt-1">
        <Trans id="To unlock your API Key" />
      </HelpText>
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
        {errorMessage ? (
          <Notice tone="error" role="alert">
            {errorMessage}
          </Notice>
        ) : null}
        <ThemedButton
          icon={<UnlockIcon className="w-4 h-4" />}
          data-element-id="api-keys-decrypt-unlock-button"
          type="submit"
          disabled={!password}
          className="w-full"
        >
          <Trans id="Unlock" />
        </ThemedButton>
        <HelpText as="div" className="text-center">
          <Trans id="If you forgot your password, you can clear your API Key and password, then enter your API Key again." />
        </HelpText>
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
