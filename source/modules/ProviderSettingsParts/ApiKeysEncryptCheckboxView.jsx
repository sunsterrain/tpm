import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import {
  useProviderSettings,
  useUserProfiles,
  LockIcon,
} from "../ProviderSettings.jsx";
import {
  MUTED_TEXT_CLASS,
  WARNING_NOTICE_CLASS,
  FIELD_LABEL_CLASS,
  ERROR_NOTICE_CLASS,
} from "../ui/AccountFormStyles.jsx";
import {
  encryptSecret,
  decryptPayload,
  joinClassNames,
} from "../ChatUtilities.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Stack } from "../components/ui/Stack.jsx";
export function ApiKeysEncryptCheckboxView({
  selectedProfile,
  setSelectedProfile,
}) {
  let [providerSettings, setProviderSettings] = useProviderSettings({}),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    { providers } = ProviderSettingsHook(),
    items = providers.flatMap((provider) => {
      let settingDefinitions = provider.settingDefinitions || [];
      return settingDefinitions.length
        ? settingDefinitions
            .filter(
              (settingDefinition) => "password" === settingDefinition.type,
            )
            .map((item) => ({
              providerID: provider.id,
              name: item.name,
            }))
        : [];
    }),
    filtered = items
      .map(
        ({ providerID, name }) => providerSettings?.[providerID]?.[name] || "",
      )
      .filter(Boolean),
    callback = (value) =>
      items
        .map(({ providerID, name }) => value?.[providerID]?.[name] || "")
        .filter(Boolean),
    items2 = selectedProfile ? callback(selectedProfile.providerSettings) : [],
    [text, setText] = React.useState(""),
    value2 = React.useId(),
    [isChecked, setIsChecked] = React.useState(() => {
      let value = filtered.some(
          (item) => "string" == typeof item && item.startsWith("encrypted-"),
        ),
        value3 = items2.some(
          (item) => "string" == typeof item && item.startsWith("encrypted-"),
        );
      return value || value3;
    }),
    [value4, setValue4] = React.useState(""),
    matches = selectedProfile
      ? items2.filter(Boolean).length > 0
      : filtered.length > 0,
    callback2 = (value) => encryptSecret(value, value4),
    handleClick = async () => {
      setText("");
      let items3 = [...filtered];
      userProfiles.forEach((userProfile) => {
        userProfile?.providerSettings &&
          items3.push(...callback(userProfile.providerSettings));
      });
      if (
        items3
          .filter(
            (item) =>
              item && "string" == typeof item && item.startsWith("encrypted-"),
          )
          .some(
            (item) =>
              !((value, value3) => {
                try {
                  return decryptPayload(value, value3);
                } catch (error) {
                  console.error(error);
                  return false;
                }
              })(item, value4),
          )
      )
        return void setText(
          i18n._({
            id: "VoO3VA",
          }),
        );
      if (selectedProfile) {
        let id = selectedProfile.id,
          selectedProfile2 = (value) => {
            if (!value || value.id !== id) return value;
            let options = {
              ...(value.providerSettings || {}),
            };
            items.forEach(({ providerID, name }) => {
              let value3 = value.providerSettings?.[providerID]?.[name];
              value3 &&
                !value3.startsWith("encrypted-") &&
                (options[providerID] = {
                  ...(options[providerID] || {}),
                  [name]: callback2(value3),
                });
            });
            return {
              ...value,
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
          let result = {
            ...previousProviderSettings,
          };
          items.forEach(({ providerID, name }) => {
            let resultEntry = result[providerID] || {},
              value = resultEntry[name];
            value &&
              !value.startsWith("encrypted-") &&
              (result[providerID] = {
                ...resultEntry,
                [name]: callback2(value),
              });
          });
          return result;
        });
      setValue4("");
    },
    mapped = filtered.map((item) => ({
      hasKey: !!item,
      isEncrypted: item && item.startsWith("encrypted-"),
    })),
    mapped2 = items2.map((item) => ({
      hasKey: !!item,
      isEncrypted: item && item.startsWith("encrypted-"),
    })),
    length = (selectedProfile ? mapped2 : mapped).filter(
      (item) => item.hasKey && !item.isEncrypted,
    ).length,
    matches2 =
      [...mapped, ...mapped2].filter((item) => item.isEncrypted).length > 0,
    matches3 = matches && 0 === length,
    matches4 = matches && length > 0;
  return (React.useEffect(() => {
    matches2 && setIsChecked(true);
  }, [matches2]),
  matches) ? (
    matches3 ? (
      <Stack space="1" textAlign="center">
        <Stack
          layout="row"
          align="center"
          justify="center"
          gap="1"
          textSize="sm"
          weight="semibold"
          className="text-green-600 dark:text-green-400"
        >
          <LockIcon className="h-4 w-4 shrink-0" />
          <Trans id="uxcgu1" />
        </Stack>
        <div className={MUTED_TEXT_CLASS}>
          <Trans id="iK_LRS" />
        </div>
      </Stack>
    ) : (
      <Stack space="4">
        {matches2 && matches4 ? (
          <div className={WARNING_NOTICE_CLASS}>
            <Trans
              id="Ud2w4n"
              values={{
                unencryptedKeys: length,
              }}
            />
          </div>
        ) : null}
        {matches2 ? null : (
          <LabeledCheckbox
            data-element-id="api-keys-encrypt-checkbox"
            containerClassName="justify-center"
            checked={isChecked}
            onChange={(event) => setIsChecked(event.target.checked)}
            label={<Trans id="6NbliF" />}
          />
        )}
        {isChecked ? (
          <Stack space="2">
            <div>
              <label className={FIELD_LABEL_CLASS} htmlFor={value2}>
                <Trans id="f7sXvi" />
              </label>
              <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1")}>
                <Trans id="OnFMha" />
              </div>
            </div>
            <StyledTextInput
              data-element-id="api-keys-encrypt-password-input"
              id={value2}
              type="password"
              placeholder={i18n._({
                id: "f7sXvi",
              })}
              value={value4}
              autoComplete="off"
              onChange={(event) => setValue4(event.target.value)}
              onKeyDown={(event) => {
                if ("Enter" === event.key) {
                  event.preventDefault();
                  handleClick();
                }
              }}
            />
            {text ? (
              <div role="alert" className={ERROR_NOTICE_CLASS}>
                {text}
              </div>
            ) : null}
            <Stack layout="row" justify="center">
              <ThemedButton
                data-element-id="api-keys-encrypt-lock-button"
                onClick={handleClick}
                disabled={!value4}
                type="submit"
              >
                <LockIcon className="w-4 h-4" />
                <span>
                  <Trans id="HD2Tiz" />
                </span>
              </ThemedButton>
            </Stack>
          </Stack>
        ) : null}
      </Stack>
    )
  ) : null;
}
