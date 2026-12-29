import { DangerConfirmationButton } from "../../shared/ui/buttons/DangerConfirmationButton.tsx";
import { DialogHeading } from "../../shared/ui/DialogHeading.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { i18n } from "@lingui/core";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { UnlockIcon } from "../../shared/icons/UnlockIcon.tsx";
import { Row } from "../../shared/ui/Row.tsx";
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
      <DialogHeading id={id} tone="strong">
        <Trans id="f7sXvi" /* Enter password */ />
      </DialogHeading>
      <Stack textAlign="center" mt="1" tone="body" textSize="sm">
        <Trans id="gLj__H" /* To unlock your API Key */ />
      </Stack>
      <Stack mt="4" space="4">
        <StyledTextInput
          data-element-id="api-keys-decrypt-password-input"
          type="password"
          placeholder={i18n._({
            id: "f7sXvi" /* Enter password */,
          })}
          value={password}
          autoComplete="off"
          aria-labelledby={id}
          onChange={(event) => setPassword(event.target.value)}
          ref={passwordInputRef}
        />
        {errorMessage ? <ErrorNotice role="alert">{errorMessage}</ErrorNotice> : null}
        <ThemedButton
          icon={<UnlockIcon size="4" />}
          data-element-id="api-keys-decrypt-unlock-button"
          type="submit"
          disabled={!password}
          fullWidth
        >
          <Trans id="VAOn4r" /* Unlock */ />
        </ThemedButton>
        <Stack textAlign="center" tone="body" textSize="sm">
          <Trans
            id="-hdF_5" /* If you forgot your password, you can clear your API Key and password, then enter your API... */
          />
        </Stack>
        <Row justify="center" align="none">
          <DangerConfirmationButton
            data-element-id="api-keys-decrypt-reset-button"
            onConfirmed={handleConfirmed}
            confirmText={() => (
              <span>
                <Trans id="6foA8n" /* Are you sure? */ />
              </span>
            )}
          >
            <span>
              <Trans id="z_5ptt" /* Clear API Key and Password */ />
            </span>
          </DangerConfirmationButton>
        </Row>
      </Stack>
    </form>
  );
}
