import { ConfirmationButton } from "../../shared/ui/ConfirmationButton.jsx";
import { LockIcon } from "../../shared/icons/LockIcon.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { useMountEffect } from "../../shared/hooks/useMountEffect.js";
import { useUserProfiles } from "../account/accountPreferences.js";
import {
  MUTED_TEXT_CLASS,
  DANGER_BUTTON_CLASS,
} from "../../shared/ui/AccountFormStyles.js";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { AppDialog } from "../../shared/ui/Dialog.jsx";
import { decryptPayload } from "../../shared/utils/encryption.js";
import { useProviders } from "./useProviders.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useId, useMemo, useRef, useState } from "react";
import { DialogHeading } from "../../shared/ui/DialogHeading.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";

export function DecryptKeysDialog({ open, setOpen, setDecryptPassword }) {
  const { providers, getProviderSettingsByID, resetPasswordSettings } =
    useProviders();
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [userProfiles] = useUserProfiles([]);
  const styledTextInputRef = useRef();
  const id = useId();
  const items = useMemo(
    () =>
      providers.flatMap((provider) => {
        const settingDefinitions = provider.settingDefinitions || [];
        if (!settingDefinitions.length) return [];
        const providerSettingsByID = getProviderSettingsByID(provider.id);
        return providerSettingsByID
          ? settingDefinitions
              .filter(
                (settingDefinition) => settingDefinition.type === "password",
              )
              .map(
                (settingDefinition) =>
                  providerSettingsByID[settingDefinition.name] || "",
              )
          : [];
      }),
    [providers, getProviderSettingsByID],
  );
  const providerKeys = useMemo(
    () =>
      userProfiles.flatMap((userProfile) =>
        userProfile?.providerSettings
          ? providers.flatMap((provider) =>
              (provider.settingDefinitions || [])
                .filter(
                  (settingDefinition) => settingDefinition.type === "password",
                )
                .map(
                  (settingDefinition) =>
                    userProfile.providerSettings?.[provider.id]?.[
                      settingDefinition.name
                    ] || "",
                ),
            )
          : [],
      ),
    [providers, userProfiles],
  );
  const hasEncryptedKeys = useMemo(
    () =>
      [...items, ...providerKeys].some(
        (item) => typeof item == "string" && item.startsWith("encrypted-"),
      ),
    [items, providerKeys],
  );
  useMountEffect(() => {
    setTimeout(() => {
      if (hasEncryptedKeys) {
        setOpen(true);
      }
    }, 500);
  }, [hasEncryptedKeys, setOpen]);
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        styledTextInputRef.current?.focus();
      }, 500);
    }
  }, [open]);
  const handleConfirmed = async () => {
    resetPasswordSettings();
    setTimeout(() => {
      window.location.reload();
    }, 500);
  };
  const handleForEach = async () => {
    try {
      if (!password) return;
      setErrorMessage("");
      let isPasswordValid = false;
      [...items, ...providerKeys]
        .filter(
          (item) => typeof item == "string" && item.startsWith("encrypted-"),
        )
        .forEach((item) => {
          if (decryptPayload(item, password)) {
            isPasswordValid = true;
          }
        });
      if (isPasswordValid) {
        setDecryptPassword(password);
        setOpen(false);
      } else
        setErrorMessage(
          i18n._({
            id: "jZxGf9" /* Incorrect password. */,
          }),
        );
    } catch (error) {
      console.error(error);
      setErrorMessage(
        i18n._({
          id: "jZxGf9" /* Incorrect password. */,
        }),
      );
    }
  };
  return (
    <AppDialog
      data-element-id="api-keys-decrypt-dialog"
      open={open}
      setOpen={setOpen}
      showCloseButton={false}
    >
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
        <Stack
          textAlign="center"
          mt="1"
          className={joinClassNames(MUTED_TEXT_CLASS)}
        >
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
            ref={styledTextInputRef}
          />
          {errorMessage ? (
            <ErrorNotice role="alert">{errorMessage}</ErrorNotice>
          ) : null}
          <ThemedButton
            data-element-id="api-keys-decrypt-unlock-button"
            type="submit"
            disabled={!password}
            fullWidth
          >
            <LockIcon className="w-4 h-4" />
            <span>
              <Trans id="VAOn4r" /* Unlock */ />
            </span>
          </ThemedButton>
          <Stack
            textAlign="center"
            className={joinClassNames(MUTED_TEXT_CLASS)}
          >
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
    </AppDialog>
  );
}
