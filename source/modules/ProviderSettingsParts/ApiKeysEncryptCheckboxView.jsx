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
              (settingDefinition) => settingDefinition.type === "password",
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
    callback = (providerSettings2) =>
      items
        .map(
          ({ providerID, name }) =>
            providerSettings2?.[providerID]?.[name] || "",
        )
        .filter(Boolean),
    items2 = selectedProfile ? callback(selectedProfile.providerSettings) : [],
    [text, setText] = React.useState(""),
    value = React.useId(),
    [isChecked, setIsChecked] = React.useState(() => {
      let value2 = filtered.some(
          (item) => typeof item == "string" && item.startsWith("encrypted-"),
        ),
        value3 = items2.some(
          (item) => typeof item == "string" && item.startsWith("encrypted-"),
        );
      return value2 || value3;
    }),
    [value4, setValue4] = React.useState(""),
    matches = selectedProfile
      ? items2.filter(Boolean).length > 0
      : filtered.length > 0,
    callback2 = (value2) => encryptSecret(value2, value4),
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
      )
        return void setText(
          i18n._({
            id: "VoO3VA",
          }),
        );
      if (selectedProfile) {
        let id = selectedProfile.id,
          selectedProfile2 = (value2) => {
            if (!value2 || value2.id !== id) return value2;
            let options = {
              ...(value2.providerSettings || {}),
            };
            items.forEach(({ providerID, name }) => {
              let value22 = value2.providerSettings?.[providerID]?.[name];
              value22 &&
                !value22.startsWith("encrypted-") &&
                (options[providerID] = {
                  ...(options[providerID] || {}),
                  [name]: callback2(value22),
                });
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
          let result = {
            ...previousProviderSettings,
          };
          items.forEach(({ providerID, name }) => {
            let resultEntry = result[providerID] || {},
              value2 = resultEntry[name];
            value2 &&
              !value2.startsWith("encrypted-") &&
              (result[providerID] = {
                ...resultEntry,
                [name]: callback2(value2),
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
    matches3 = matches && length === 0,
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
              <label className={FIELD_LABEL_CLASS} htmlFor={value}>
                <Trans id="f7sXvi" />
              </label>
              <Stack mt="1" className={joinClassNames(MUTED_TEXT_CLASS)}>
                <Trans id="OnFMha" />
              </Stack>
            </div>
            <StyledTextInput
              data-element-id="api-keys-encrypt-password-input"
              id={value}
              type="password"
              placeholder={i18n._({
                id: "f7sXvi",
              })}
              value={value4}
              autoComplete="off"
              onChange={(event) => setValue4(event.target.value)}
              onKeyDown={(event) => {
                if (event.key === "Enter") {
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
