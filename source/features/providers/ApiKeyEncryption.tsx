import type { UserProfile, PluginSettingDefinition } from "../../shared/types";
import { ApiKeyEncryptionFields } from "./ApiKeyEncryptionFields.tsx";

import { useProviderSettings } from "./providerPreferences.ts";
import { useUserProfiles } from "../account/accountPreferences.ts";
import { LockIcon } from "../../shared/icons/LockIcon.tsx";

import { encryptSecret, decryptPayload } from "../../shared/utils/encryption.ts";
import { useProviders } from "./useProviders.ts";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useId, useState } from "react";
import { HelpText } from "../../shared/ui/HelpText.tsx";

function tryDecryptPayload(encryptedText: string, password: string) {
  try {
    return decryptPayload(encryptedText, password);
  } catch (error) {
    console.error(error);
    return false;
  }
}

interface ApiKeyEncryptionProps {
  selectedProfile?: UserProfile;
  setSelectedProfile?: (encryptProfile: (profile: any) => any) => void;
}

export function ApiKeyEncryption({ selectedProfile, setSelectedProfile }: ApiKeyEncryptionProps) {
  const [providerSettings, setProviderSettings] = useProviderSettings({});
  const [userProfiles, setUserProfiles] = useUserProfiles([]);
  const { providers } = useProviders();
  const keySettings = providers.flatMap((provider) => {
    const settingDefinitions = provider.settingDefinitions || [];
    return settingDefinitions.length
      ? settingDefinitions
          .filter(
            (settingDefinition: PluginSettingDefinition) => settingDefinition.type === "password",
          )
          .map((settingDefinition: PluginSettingDefinition) => ({
            providerID: provider.id,
            name: settingDefinition.name,
          }))
      : [];
  });
  const savedKeys = keySettings
    .map(({ providerID, name }) => providerSettings?.[providerID]?.[name] || "")
    .filter(Boolean);
  const collectSecrets = (providerSettings: any) =>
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
  const handleEncryptSecret = (secret: string) => encryptSecret(secret, encryptionPassword);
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
        i18n._(
          "Incorrect password. All API keys must be encrypted with the same password. If you forgot your password, you can remove all API keys and add them again.",
        ),
      );
      return;
    }
    if (selectedProfile) {
      const id = selectedProfile.id;
      const encryptProfile = (profile: UserProfile) => {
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
      setUserProfiles((previousUserProfiles: any[]) =>
        Array.isArray(previousUserProfiles)
          ? previousUserProfiles.map(encryptProfile)
          : previousUserProfiles,
      );
      setSelectedProfile!(encryptProfile);
    } else
      setProviderSettings((previousProviderSettings = {}) => {
        const result: Record<string, any> = {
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
      <div className="space-y-1 text-center">
        <div className="flex items-center justify-center gap-1 text-sm font-semibold text-green-600 dark:text-green-400">
          <LockIcon className="w-4 h-4 shrink-0" />
          <Trans id="Your API key is encrypted with a password" />
        </div>
        <HelpText as="div">
          <Trans
            id={
              'If you forgot or want to change your password, click "Change Key" and enter the API key again.'
            }
          />
        </HelpText>
      </div>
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
