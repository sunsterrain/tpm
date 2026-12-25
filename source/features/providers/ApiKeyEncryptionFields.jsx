import { Stack } from "../../shared/ui/Stack.jsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";
import { Trans } from "@lingui/react";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { i18n } from "@lingui/core";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LockIcon } from "../../shared/icons/LockIcon.jsx";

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
}) {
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
              data-element-id="api-keys-encrypt-lock-button"
              onClick={applyEncryption}
              disabled={!encryptionPassword}
              type="submit"
            >
              <LockIcon className="w-4 h-4" />
              <span>
                <Trans id="HD2Tiz" /* Lock */ />
              </span>
            </ThemedButton>
          </Row>
        </Stack>
      ) : null}
    </Stack>
  );
}
