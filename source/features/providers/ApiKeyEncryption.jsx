import { ApiKeyEncryptionFields } from "./ApiKeyEncryptionFields.jsx";

import { useProviderSettings } from "./providerPreferences.ts";
import { useUserProfiles } from "../account/accountPreferences.ts";
import { LockIcon } from "../../shared/icons/LockIcon.jsx";

import { MutedText } from "../../shared/ui/MutedText.jsx";

import { encryptSecret, decryptPayload } from "../../shared/utils/encryption.ts";
import { useProviders } from "./useProviders.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useId, useState } from "react";
import { Stack } from "../../shared/ui/Stack.jsx";

import { LockIconRow } from "./LockIconRow.jsx";

function tryDecryptPayload(encryptedText, password) {
  try {
    return decryptPayload(encryptedText, password);
  } catch (error) {
    console.error(error);
    return false;
  }
}

export function ApiKeyEncryption({ selectedProfile, setSelectedProfile }) {
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const { providers } = useProviders();
  const keySettings = providers.flatMap((provider) => {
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
  const savedKeys = keySettings
    .map(({ providerID, name }) => providerSettings?.[providerID]?.[name] || "")
    .filter(Boolean);
  const collectSecrets = (providerSettings) =>
    keySettings
      .map(({ providerID, name }) => providerSettings?.[providerID]?.[name] || "")
      .filter(Boolean);
  const profileSecrets = selectedProfile ? collectSecrets(selectedProfile.providerSettings) : [];
  const [errorMessage, setErrorMessage] = useState("");
  const passwordInputID = useId();
  const [isEncryptionEnabled, setIsEncryptionEnabled] = useState(() => {
    const hasEncryptedSecret = savedKeys.some(
      (item) => typeof item == "string" && item.startsWith("encrypted-"),
    );
    const hasEncryptedProfileSecret = profileSecrets.some(
      (profileSecret) => typeof profileSecret == "string" && profileSecret.startsWith("encrypted-"),
    );
    return hasEncryptedSecret || hasEncryptedProfileSecret;
  });
  const [encryptionPassword, setEncryptionPassword] = useState("");
  const hasAnyKey = selectedProfile
    ? profileSecrets.filter(Boolean).length > 0
    : savedKeys.length > 0;
  const handleEncryptSecret = (secret) => encryptSecret(secret, encryptionPassword);
  const applyEncryption = async () => {
    setErrorMessage("");
    const allSecrets = [...savedKeys];
    userProfiles.forEach((userProfile) => {
      if (userProfile?.providerSettings) {
        allSecrets.push(...collectSecrets(userProfile.providerSettings));
      }
    });
    if (
      allSecrets
        .filter((secret) => secret && typeof secret == "string" && secret.startsWith("encrypted-"))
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
      const encryptProfile = (profile) => {
        if (!profile || profile.id !== id) return profile;
        const encryptedSettings = {
          ...(profile.providerSettings || {}),
        };
        keySettings.forEach(({ providerID, name }) => {
          const secret = profile.providerSettings?.[providerID]?.[name];
          if (secret && !secret.startsWith("encrypted-")) {
            encryptedSettings[providerID] = {
              ...(encryptedSettings[providerID] || {}),
              [name]: handleEncryptSecret(secret),
            };
          }
        });
        return {
          ...profile,
          providerSettings: encryptedSettings,
        };
      };
      setUserProfiles((previousUserProfiles) =>
        Array.isArray(previousUserProfiles)
          ? previousUserProfiles.map(encryptProfile)
          : previousUserProfiles,
      );
      setSelectedProfile(encryptProfile);
    } else
      setProviderSettings((previousProviderSettings = {}) => {
        const result = {
          ...previousProviderSettings,
        };
        keySettings.forEach(({ providerID, name }) => {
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
  const sharedKeyStates = savedKeys.map((item) => ({
    hasKey: !!item,
    isEncrypted: item && item.startsWith("encrypted-"),
  }));
  const profileKeyStates = profileSecrets.map((profileSecret) => ({
    hasKey: !!profileSecret,
    isEncrypted: profileSecret && profileSecret.startsWith("encrypted-"),
  }));
  const unencryptedCount = (selectedProfile ? profileKeyStates : sharedKeyStates).filter(
    (item) => item.hasKey && !item.isEncrypted,
  ).length;
  const hasEncryptedKey =
    [...sharedKeyStates, ...profileKeyStates].filter((item) => item.isEncrypted).length > 0;
  const allEncrypted = hasAnyKey && unencryptedCount === 0;
  const needsEncryption = hasAnyKey && unencryptedCount > 0;
  useEffect(() => {
    if (hasEncryptedKey) {
      setIsEncryptionEnabled(true);
    }
  }, [hasEncryptedKey]);
  if (!hasAnyKey) {
    return null;
  }
  if (allEncrypted) {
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
    <ApiKeyEncryptionFields
      hasEncryptedKey={hasEncryptedKey}
      needsEncryption={needsEncryption}
      unencryptedCount={unencryptedCount}
      isEncryptionEnabled={isEncryptionEnabled}
      setIsEncryptionEnabled={setIsEncryptionEnabled}
      passwordInputID={passwordInputID}
      encryptionPassword={encryptionPassword}
      setEncryptionPassword={setEncryptionPassword}
      applyEncryption={applyEncryption}
      errorMessage={errorMessage}
    />
  );
}
