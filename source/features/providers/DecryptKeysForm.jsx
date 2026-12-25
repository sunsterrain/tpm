import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { MUTED_TEXT_CLASS, DANGER_BUTTON_CLASS } from "../../shared/ui/AccountFormStyles.js";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { i18n } from "@lingui/core";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { UnlockIcon } from "../../shared/icons/UnlockIcon.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";

export function DecryptKeysForm({
  handleForEach,
  id,
  password,
  setPassword,
  passwordInputRef,
  errorMessage,
  handleConfirmed,
}) {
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
      <Stack textAlign="center" mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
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
          data-element-id="api-keys-decrypt-unlock-button"
          type="submit"
          disabled={!password}
          fullWidth
        >
          <UnlockIcon className="w-4 h-4" />
          <span>
            <Trans id="VAOn4r" /* Unlock */ />
          </span>
        </ThemedButton>
        <Stack textAlign="center" className={joinClassNames(MUTED_TEXT_CLASS)}>
          <Trans
            id="-hdF_5" /* If you forgot your password, you can clear your API Key and password, then enter your API... */
          />
        </Stack>
        <Row justify="center" align="none">
          <ConfirmationButton
            data-element-id="api-keys-decrypt-reset-button"
            onConfirmed={handleConfirmed}
            className={DANGER_BUTTON_CLASS}
            confirmText={() => (
              <span>
                <Trans id="6foA8n" /* Are you sure? */ />
              </span>
            )}
          >
            <span>
              <Trans id="z_5ptt" /* Clear API Key and Password */ />
            </span>
          </ConfirmationButton>
        </Row>
      </Stack>
    </form>
  );
}
