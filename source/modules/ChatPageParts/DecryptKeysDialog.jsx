import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LockIcon } from "../icons/LockIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { useUserProfiles2 } from "../ChatPage.jsx";
import {
  MUTED_TEXT_CLASS,
  ERROR_NOTICE_CLASS,
  DANGER_BUTTON_CLASS,
} from "../ui/AccountFormStyles.jsx";
import { AppDialog } from "../Dialog.jsx";
import { decryptPayload, joinClassNames } from "../ChatUtilities.jsx";
import { ProviderSettingsHook } from "../providers/ProviderSettingsHook.jsx";
import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import * as React from "react";
import { Text } from "../components/ui/Text.jsx";
import { Stack } from "../components/ui/Stack.jsx";
export function DecryptKeysDialog({ open, setOpen, setDecryptPassword }) {
  let { providers, getProviderSettingsByID, resetPasswordSettings } =
      ProviderSettingsHook(),
    [value, setValue] = React.useState(""),
    [text, setText] = React.useState(""),
    [userProfiles2] = useUserProfiles2([]),
    ref = React.useRef(),
    value2 = React.useId(),
    items = React.useMemo(
      () =>
        providers.flatMap((provider) => {
          let settingDefinitions = provider.settingDefinitions || [];
          if (!settingDefinitions.length) return [];
          let providerSettingsByID = getProviderSettingsByID(provider.id);
          return providerSettingsByID
            ? settingDefinitions
                .filter(
                  (settingDefinition) => "password" === settingDefinition.type,
                )
                .map((item) => providerSettingsByID[item.name] || "")
            : [];
        }),
      [providers, getProviderSettingsByID],
    ),
    items2 = React.useMemo(
      () =>
        userProfiles2.flatMap((item) =>
          item?.providerSettings
            ? providers.flatMap((provider) =>
                (provider.settingDefinitions || [])
                  .filter((item2) => "password" === item2.type)
                  .map(
                    (item2) =>
                      item.providerSettings?.[provider.id]?.[item2.name] || "",
                  ),
              )
            : [],
        ),
      [providers, userProfiles2],
    ),
    value3 = React.useMemo(
      () =>
        [...items, ...items2].some(
          (item) => "string" == typeof item && item.startsWith("encrypted-"),
        ),
      [items, items2],
    );
  MountEffectHook(() => {
    setTimeout(() => {
      value3 && setOpen(true);
    }, 500);
  }, [value3, setOpen]);
  React.useEffect(() => {
    open &&
      setTimeout(() => {
        ref.current?.focus();
      }, 500);
  }, [open]);
  let handleConfirmed = async () => {
      resetPasswordSettings();
      setTimeout(() => {
        window.location.reload();
      }, 500);
    },
    callback = async () => {
      try {
        if (!value) return;
        setText("");
        let flag = false;
        [...items, ...items2]
          .filter(
            (item) => "string" == typeof item && item.startsWith("encrypted-"),
          )
          .forEach((item) => {
            decryptPayload(item, value) && (flag = true);
          });
        if (flag) {
          setDecryptPassword(value);
          setOpen(false);
        } else
          setText(
            i18n._({
              id: "jZxGf9",
            }),
          );
      } catch (error) {
        console.error(error);
        setText(
          i18n._({
            id: "jZxGf9",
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
          callback();
        }}
      >
        <Text
          as="h2"
          id={value2}
          tone="strong"
          scale="xl"
          weight="semibold"
          layout="center"
        >
          <Trans id="f7sXvi" />
        </Text>
        <div className={joinClassNames(MUTED_TEXT_CLASS, "mt-1 text-center")}>
          <Trans id="gLj__H" />
        </div>
        <div className="mt-4 space-y-4">
          <StyledTextInput
            data-element-id="api-keys-decrypt-password-input"
            type="password"
            placeholder={i18n._({
              id: "f7sXvi",
            })}
            value={value}
            autoComplete="off"
            aria-labelledby={value2}
            onChange={(event) => setValue(event.target.value)}
            ref={ref}
          />
          {text ? (
            <div role="alert" className={ERROR_NOTICE_CLASS}>
              {text}
            </div>
          ) : null}
          <ThemedButton
            data-element-id="api-keys-decrypt-unlock-button"
            type="submit"
            disabled={!value}
            className="w-full"
          >
            <LockIcon className="w-4 h-4" />
            <span>
              <Trans id="VAOn4r" />
            </span>
          </ThemedButton>
          <div className={joinClassNames(MUTED_TEXT_CLASS, "text-center")}>
            <Trans id="-hdF_5" />
          </div>
          <Stack layout="row" justify="center">
            <ConfirmationButton
              data-element-id="api-keys-decrypt-reset-button"
              onConfirmed={handleConfirmed}
              className={DANGER_BUTTON_CLASS}
              confirmText={() => (
                <span>
                  <Trans id="6foA8n" />
                </span>
              )}
            >
              <span>
                <Trans id="z_5ptt" />
              </span>
            </ConfirmationButton>
          </Stack>
        </div>
      </form>
    </AppDialog>
  );
}
