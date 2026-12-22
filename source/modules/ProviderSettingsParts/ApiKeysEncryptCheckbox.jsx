import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import {
  useProviderSettings,
  useUserProfiles,
  LockIcon,
} from "../ProviderSettings.jsx";
import { ErrorNotice } from "../components/ui/ErrorNotice.jsx";
import { MutedText } from "../components/ui/MutedText.jsx";
import { WarningNotice } from "../components/ui/WarningNotice.jsx";
import { encryptSecret, decryptPayload } from "../ChatUtilities.jsx";
import { useProviders } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { useEffect, useId, useState } from "react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Row } from "../components/ui/Row.jsx";
import { FieldHeading } from "../components/common/FieldHeading.jsx";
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
  const callback = (providerSettings) =>
    items
      .map(
        ({ providerID, name }) => providerSettings?.[providerID]?.[name] || "",
      )
      .filter(Boolean);
  const items2 = selectedProfile
    ? callback(selectedProfile.providerSettings)
    : [];
  const [text, setText] = useState("");
  const htmlFor = useId();
  const [isChecked, setIsChecked] = useState(() => {
    const value2 = filtered.some(
      (item) => typeof item == "string" && item.startsWith("encrypted-"),
    );
    const value3 = items2.some(
      (item) => typeof item == "string" && item.startsWith("encrypted-"),
    );
    return value2 || value3;
  });
  const [value4, setValue] = useState("");
  const matches = selectedProfile
    ? items2.filter(Boolean).length > 0
    : filtered.length > 0;
  const handleEncryptSecret = (value2) => encryptSecret(value2, value4);
  const handleClick = async () => {
    setText("");
    const items3 = [...filtered];
    userProfiles.forEach((userProfile) => {
      if (userProfile?.providerSettings) {
        items3.push(...callback(userProfile.providerSettings));
      }
    });
    if (
      items3
        .filter(
          (item) =>
            item && typeof item == "string" && item.startsWith("encrypted-"),
        )
        .some(
          (item) =>
            !((value2, value3) => {
              try {
                return decryptPayload(value2, value3);
              } catch (error) {
                console.error(error);
                return false;
              }
            })(item, value4),
        )
    ) {
      setText(
        i18n._({
          id: "VoO3VA" /* Incorrect password. All API keys must be encrypted with the same password. If you forgot y... */,
        }),
      );
      return;
    }
    if (selectedProfile) {
      const id = selectedProfile.id;
      const selectedProfile2 = (value2) => {
        if (!value2 || value2.id !== id) return value2;
        const options = {
          ...(value2.providerSettings || {}),
        };
        items.forEach(({ providerID, name }) => {
          const value22 = value2.providerSettings?.[providerID]?.[name];
          if (value22 && !value22.startsWith("encrypted-")) {
            options[providerID] = {
              ...(options[providerID] || {}),
              [name]: handleEncryptSecret(value22),
            };
          }
        });
        return {
          ...value2,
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
          const value2 = resultEntry[name];
          if (value2 && !value2.startsWith("encrypted-")) {
            result[providerID] = {
              ...resultEntry,
              [name]: handleEncryptSecret(value2),
            };
          }
        });
        return result;
      });
    setValue("");
  };
  const mapped = filtered.map((item) => ({
    hasKey: !!item,
    isEncrypted: item && item.startsWith("encrypted-"),
  }));
  const mapped2 = items2.map((item) => ({
    hasKey: !!item,
    isEncrypted: item && item.startsWith("encrypted-"),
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
        <CenteredRow
          gap="1"
          textSize="sm"
          weight="semibold"
          className="text-green-600 dark:text-green-400"
        >
          <LockIcon className="h-4 w-4 shrink-0" />
          <Trans id="uxcgu1" /* Your API key is encrypted with a password */ />
        </CenteredRow>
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
            value={value4}
            autoComplete="off"
            onChange={(event) => setValue(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Enter") {
                event.preventDefault();
                handleClick();
              }
            }}
          />
          {text ? <ErrorNotice role="alert">{text}</ErrorNotice> : null}
          <Row justify="center" align="none">
            <ThemedButton
              data-element-id="api-keys-encrypt-lock-button"
              onClick={handleClick}
              disabled={!value4}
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
