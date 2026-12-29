import type { PluginSettingDefinition } from "../../shared/types";
import { DecryptKeysForm } from "./DecryptKeysForm.tsx";

import { useMountEffect } from "../../shared/hooks/useMountEffect.ts";
import { useUserProfiles } from "../account/accountPreferences.ts";

import { AppDialog } from "../../shared/ui/Dialog.tsx";
import { decryptPayload } from "../../shared/utils/encryption.ts";
import { useProviders } from "./useProviders.ts";
import { i18n } from "@lingui/core";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import type { Dispatch, SetStateAction } from "react";

interface DecryptKeysDialogProps {
  open: boolean;
  setOpen: Dispatch<SetStateAction<boolean>>;
  setDecryptPassword: Dispatch<SetStateAction<string>>;
}

export function DecryptKeysDialog({ open, setOpen, setDecryptPassword }: DecryptKeysDialogProps) {
  const { providers, getProviderSettingsByID, resetPasswordSettings } = useProviders();
  const [password, setPassword] = useState("");
  const [errorMessage, setErrorMessage] = useState("");
  const [userProfiles] = useUserProfiles([]);
  const passwordInputRef = useRef<any>();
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
                (settingDefinition: PluginSettingDefinition) =>
                  settingDefinition.type === "password",
              )
              .map(
                (settingDefinition: PluginSettingDefinition) =>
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
                  (settingDefinition: PluginSettingDefinition) =>
                    settingDefinition.type === "password",
                )
                .map(
                  (settingDefinition: PluginSettingDefinition) =>
                    userProfile.providerSettings?.[provider.id]?.[settingDefinition.name] || "",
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
  (useMountEffect as any)(() => {
    setTimeout(() => {
      if (hasEncryptedKeys) {
        setOpen(true);
      }
    }, 500);
  }, [hasEncryptedKeys, setOpen]);
  useEffect(() => {
    if (open) {
      setTimeout(() => {
        passwordInputRef.current?.focus();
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
        .filter((item) => typeof item == "string" && item.startsWith("encrypted-"))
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
      <DecryptKeysForm
        handleForEach={handleForEach}
        id={id}
        password={password}
        setPassword={setPassword}
        passwordInputRef={passwordInputRef}
        errorMessage={errorMessage}
        handleConfirmed={handleConfirmed}
      />
    </AppDialog>
  );
}
