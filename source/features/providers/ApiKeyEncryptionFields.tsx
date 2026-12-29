import { Stack } from "../../shared/ui/Stack.tsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.tsx";
import { Trans } from "@lingui/react";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.tsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.tsx";
import { i18n } from "@lingui/core";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LockIcon } from "../../shared/icons/LockIcon.tsx";
import type { Dispatch, SetStateAction } from "react";

interface ApiKeyEncryptionFieldsProps {
  hasEncryptedKey: boolean;
  needsEncryption: boolean;
  unencryptedCount: number;
  isEncryptionEnabled: boolean;
  setIsEncryptionEnabled: Dispatch<SetStateAction<boolean>>;
  passwordInputID: string;
  encryptionPassword: string;
  setEncryptionPassword: Dispatch<SetStateAction<string>>;
  applyEncryption: () => void;
  errorMessage: string;
}

export function ApiKeyEncryptionFields({
  hasEncryptedKey,
  needsEncryption,
  unencryptedCount,
  isEncryptionEnabled,
  setIsEncryptionEnabled,
  passwordInputID,
  encryptionPassword,
  setEncryptionPassword,
  applyEncryption,
  errorMessage,
}: ApiKeyEncryptionFieldsProps) {
  return (
    <Stack space="4">
      {hasEncryptedKey && needsEncryption ? (
        <WarningNotice>
          <Trans
            id="Ud2w4n"
            /* Warning: you have {unencryptedKeys} unencrypted API keys. Please enter your password again... */ values={{
              unencryptedKeys: unencryptedCount,
            }}
          />
        </WarningNotice>
      ) : null}
      {hasEncryptedKey ? null : (
        <LabeledCheckbox
          data-element-id="api-keys-encrypt-checkbox"
          containerClassName="justify-center"
          checked={isEncryptionEnabled}
          onChange={(event) => setIsEncryptionEnabled(event.target.checked)}
          label={<Trans id="6NbliF" /* Encrypt API key with password */ />}
        />
      )}
      {isEncryptionEnabled ? (
        <Stack space="2">
          <FieldHeading
            htmlFor={passwordInputID}
            label={<Trans id="f7sXvi" /* Enter password */ />}
            hint={
              <Trans
                id="OnFMha" /* TypingMind will ask for your password every time you open the app. If you forget your pass... */
              />
            }
          />
          <StyledTextInput
            data-element-id="api-keys-encrypt-password-input"
            id={passwordInputID}
            type="password"
            placeholder={i18n._({
              id: "f7sXvi" /* Enter password */,
            })}
            value={encryptionPassword}
            autoComplete="off"
            onChange={(event) => setEncryptionPassword(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                applyEncryption();
              }
            }}
          />
          {errorMessage ? <ErrorNotice role="alert">{errorMessage}</ErrorNotice> : null}
          <Row justify="center" align="none">
            <ThemedButton
              icon={<LockIcon size="4" />}
              data-element-id="api-keys-encrypt-lock-button"
              onClick={applyEncryption}
              disabled={!encryptionPassword}
              type="submit"
            >
              <Trans id="HD2Tiz" /* Lock */ />
            </ThemedButton>
          </Row>
        </Stack>
      ) : null}
    </Stack>
  );
}
