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
export function DecryptKeysDialog({ open, setOpen, setDecryptPassword }) {
  let { providers, getProviderSettingsByID, resetPasswordSettings } =
      ProviderSettingsHook(),
    [r, l] = React.useState(""),
    [o, d] = React.useState(""),
    [userProfiles2] = useUserProfiles2([]),
    u = React.useRef(),
    m = React.useId(),
    x = React.useMemo(
      () =>
        providers.flatMap((e) => {
          let t = e.settingDefinitions || [];
          if (!t.length) return [];
          let s = getProviderSettingsByID(e.id);
          return s
            ? t.filter((e) => "password" === e.type).map((e) => s[e.name] || "")
            : [];
        }),
      [providers, getProviderSettingsByID],
    ),
    p = React.useMemo(
      () =>
        userProfiles2.flatMap((e) =>
          e?.providerSettings
            ? providers.flatMap((t) =>
                (t.settingDefinitions || [])
                  .filter((e) => "password" === e.type)
                  .map((s) => e.providerSettings?.[t.id]?.[s.name] || ""),
              )
            : [],
        ),
      [providers, userProfiles2],
    ),
    b = React.useMemo(
      () =>
        [...x, ...p].some(
          (e) => "string" == typeof e && e.startsWith("encrypted-"),
        ),
      [x, p],
    );
  MountEffectHook(() => {
    setTimeout(() => {
      b && setOpen(true);
    }, 500);
  }, [b, setOpen]);
  React.useEffect(() => {
    open &&
      setTimeout(() => {
        u.current?.focus();
      }, 500);
  }, [open]);
  let j = async () => {
      resetPasswordSettings();
      setTimeout(() => {
        window.location.reload();
      }, 500);
    },
    v = async () => {
      try {
        if (!r) return;
        d("");
        let e = false;
        [...x, ...p]
          .filter((e) => "string" == typeof e && e.startsWith("encrypted-"))
          .forEach((t) => {
            decryptPayload(t, r) && (e = true);
          });
        if (e) {
          setDecryptPassword(r);
          setOpen(false);
        } else
          d(
            i18n._({
              id: "jZxGf9",
            }),
          );
      } catch (error) {
        console.error(error);
        d(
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
        onSubmit={(e) => {
          e.preventDefault();
          v();
        }}
      >
        <h2
          id={m}
          className="text-xl text-center font-semibold text-slate-900 dark:text-white"
        >
          <Trans id="f7sXvi" />
        </h2>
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
            value={r}
            autoComplete="off"
            aria-labelledby={m}
            onChange={(e) => l(e.target.value)}
            ref={u}
          />
          {o ? (
            <div role="alert" className={ERROR_NOTICE_CLASS}>
              {o}
            </div>
          ) : null}
          <ThemedButton
            data-element-id="api-keys-decrypt-unlock-button"
            type="submit"
            disabled={!r}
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
          <div className="flex justify-center">
            <ConfirmationButton
              data-element-id="api-keys-decrypt-reset-button"
              onConfirmed={j}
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
          </div>
        </div>
      </form>
    </AppDialog>
  );
}
