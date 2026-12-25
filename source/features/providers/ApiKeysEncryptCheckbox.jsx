import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { StyledTextInput } from "../../shared/ui/StyledTextInput.jsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.jsx";
import { useProviderSettings } from "./providerPreferences.js";
import { useUserProfiles } from "../account/accountPreferences.js";
import { LockIcon } from "./ProviderSettingsIcons.jsx";
import { ErrorNotice } from "../../shared/ui/ErrorNotice.jsx";
import { MutedText } from "../../shared/ui/MutedText.jsx";
import { WarningNotice } from "../../shared/ui/WarningNotice.jsx";
import {
  encryptSecret,
  decryptPayload,
} from "../../shared/utils/encryption.js";
import { useProviders } from "./useProviders.js";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useId, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { FieldHeading } from "../../shared/ui/common/FieldHeading.jsx";
import { LockIconRow } from "./LockIconRow.jsx";

function tryDecryptPayload(encryptedText, password) {
  try {
    return decryptPayload(encryptedText, password);
  } catch (error) {
    console.error(error);
    return false;
  }
}

export function ApiKeysEncryptCheckbox({
  selectedProfile,
  setSelectedProfile,
}) {
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const { providers } = useProviders();
  const items = providers.flatMap((provider) => {
    const settingDefinitions = provider.settingDefinitions || [];
    return settingDefinitions.length
      ? settingDefinitions
          .filter((settingDefinition) => settingDefinition.type === "password")
          .map((settingDefinition) => ({
            providerID: provider.id,
            name: settingDefinition.name,
          }))
      : [];
  });
  const filtered = items
    .map(({ providerID, name }) => providerSettings?.[providerID]?.[name] || "")
    .filter(Boolean);
  const collectSecrets = (providerSettings) =>
    items
      .map(
        ({ providerID, name }) => providerSettings?.[providerID]?.[name] || "",
      )
      .filter(Boolean);
  const profileSecrets = selectedProfile
    ? collectSecrets(selectedProfile.providerSettings)
    : [];
  const [errorMessage, setErrorMessage] = useState("");
  const htmlFor = useId();
  const [isChecked, setIsChecked] = useState(() => {
    const hasEncryptedSecret = filtered.some(
      (item) => typeof item == "string" && item.startsWith("encrypted-"),
    );
    const hasEncryptedProfileSecret = profileSecrets.some(
      (profileSecret) =>
        typeof profileSecret == "string" &&
        profileSecret.startsWith("encrypted-"),
    );
    return hasEncryptedSecret || hasEncryptedProfileSecret;
  });
  const [encryptionPassword, setEncryptionPassword] = useState("");
  const matches = selectedProfile
    ? profileSecrets.filter(Boolean).length > 0
    : filtered.length > 0;
  const handleEncryptSecret = (secret) =>
    encryptSecret(secret, encryptionPassword);
  const handleClick = async () => {
    setErrorMessage("");
    const allSecrets = [...filtered];
    userProfiles.forEach((userProfile) => {
      if (userProfile?.providerSettings) {
        allSecrets.push(...collectSecrets(userProfile.providerSettings));
      }
    });
    if (
      allSecrets
        .filter(
          (secret) =>
            secret &&
            typeof secret == "string" &&
            secret.startsWith("encrypted-"),
        )
        .some((secret) => !tryDecryptPayload(secret, encryptionPassword))
    ) {
      setErrorMessage(
        i18n._({
          id: "VoO3VA" /* Incorrect password. All API keys must be encrypted with the same password. If you forgot y... */,
        }),
      );
      return;
    }
    if (selectedProfile) {
      const id = selectedProfile.id;
      const selectedProfile2 = (profile) => {
        if (!profile || profile.id !== id) return profile;
        const options = {
          ...(profile.providerSettings || {}),
        };
        items.forEach(({ providerID, name }) => {
          const secret = profile.providerSettings?.[providerID]?.[name];
          if (secret && !secret.startsWith("encrypted-")) {
            options[providerID] = {
              ...(options[providerID] || {}),
              [name]: handleEncryptSecret(secret),
            };
          }
        });
        return {
          ...profile,
          providerSettings: options,
        };
      };
      setUserProfiles((previousUserProfiles) =>
        Array.isArray(previousUserProfiles)
          ? previousUserProfiles.map(selectedProfile2)
          : previousUserProfiles,
      );
      setSelectedProfile(selectedProfile2);
    } else
      setProviderSettings((previousProviderSettings = {}) => {
        const result = {
          ...previousProviderSettings,
        };
        items.forEach(({ providerID, name }) => {
          const resultEntry = result[providerID] || {};
          const secret = resultEntry[name];
          if (secret && !secret.startsWith("encrypted-")) {
            result[providerID] = {
              ...resultEntry,
              [name]: handleEncryptSecret(secret),
            };
          }
        });
        return result;
      });
    setEncryptionPassword("");
  };
  const mapped = filtered.map((item) => ({
    hasKey: !!item,
    isEncrypted: item && item.startsWith("encrypted-"),
  }));
  const mapped2 = profileSecrets.map((profileSecret) => ({
    hasKey: !!profileSecret,
    isEncrypted: profileSecret && profileSecret.startsWith("encrypted-"),
  }));
  const length = (selectedProfile ? mapped2 : mapped).filter(
    (item) => item.hasKey && !item.isEncrypted,
  ).length;
  const matches2 =
    [...mapped, ...mapped2].filter((item) => item.isEncrypted).length > 0;
  const matches3 = matches && length === 0;
  const matches4 = matches && length > 0;
  useEffect(() => {
    if (matches2) {
      setIsChecked(true);
    }
  }, [matches2]);
  if (!matches) {
    return null;
  }
  if (matches3) {
    return (
      <Stack space="1" textAlign="center">
        <LockIconRow>
          <LockIcon className="h-4 w-4 shrink-0" />
          <Trans id="uxcgu1" /* Your API key is encrypted with a password */ />
        </LockIconRow>
        <MutedText>
          <Trans
            id="iK_LRS" /* If you forgot or want to change your password, click "Change Key" and enter the API key ag... */
          />
        </MutedText>
      </Stack>
    );
  }
  return (
    <Stack space="4">
      {matches2 && matches4 ? (
        <WarningNotice>
          <Trans
            id="Ud2w4n"
            /* Warning: you have {unencryptedKeys} unencrypted API keys. Please enter your password again... */ values={{
              unencryptedKeys: length,
            }}
          />
        </WarningNotice>
      ) : null}
      {matches2 ? null : (
        <LabeledCheckbox
          data-element-id="api-keys-encrypt-checkbox"
          containerClassName="justify-center"
          checked={isChecked}
          onChange={(event) => setIsChecked(event.target.checked)}
          label={<Trans id="6NbliF" /* Encrypt API key with password */ />}
        />
      )}
      {isChecked ? (
        <Stack space="2">
          <FieldHeading
            htmlFor={htmlFor}
            label={<Trans id="f7sXvi" /* Enter password */ />}
            hint={
              <Trans
                id="OnFMha" /* TypingMind will ask for your password every time you open the app. If you forget your pass... */
              />
            }
          />
          <StyledTextInput
            data-element-id="api-keys-encrypt-password-input"
            id={htmlFor}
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
                handleClick();
              }
            }}
          />
          {errorMessage ? (
            <ErrorNotice role="alert">{errorMessage}</ErrorNotice>
          ) : null}
          <Row justify="center" align="none">
            <ThemedButton
              data-element-id="api-keys-encrypt-lock-button"
              onClick={handleClick}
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
