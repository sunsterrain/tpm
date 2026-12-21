import { ConfirmationButton } from "../ui/ConfirmationButton.jsx";
import { LockIcon } from "../icons/LockIcon.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { ProviderSettingsHookApi, useUserProfiles2, MountEffectHookApi, ChatUtilitiesApi, Locale, DialogApi, Translation, AccountFormStylesApi, StyledTextInputApi, ThemedButtonApi, LockIconApi, ConfirmationButtonApi } from "../ChatPage.jsx";
import * as React from "react";
export function DecryptKeysDialog({
  open,
  setOpen,
  setDecryptPassword
}) {
  let {
      providers,
      getProviderSettingsByID,
      resetPasswordSettings
    } = (0, ProviderSettingsHookApi.f)(),
    [r, l] = (0, React.useState)(""),
    [o, d] = (0, React.useState)(""),
    [userProfiles2] = useUserProfiles2([]),
    u = (0, React.useRef)(),
    m = (0, React.useId)(),
    x = (0, React.useMemo)(() => providers.flatMap(e => {
      let t = e.settingDefinitions || [];
      if (!t.length) return [];
      let s = getProviderSettingsByID(e.id);
      return s ? t.filter(e => "password" === e.type).map(e => s[e.name] || "") : [];
    }), [providers, getProviderSettingsByID]),
    p = (0, React.useMemo)(() => userProfiles2.flatMap(e => e?.providerSettings ? providers.flatMap(t => (t.settingDefinitions || []).filter(e => "password" === e.type).map(s => e.providerSettings?.[t.id]?.[s.name] || "")) : []), [providers, userProfiles2]),
    b = (0, React.useMemo)(() => [...x, ...p].some(e => "string" == typeof e && e.startsWith("encrypted-")), [x, p]);
  (0, MountEffectHook)(() => {
    setTimeout(() => {
      b && setOpen(true);
    }, 500);
  }, [b, setOpen]), (0, React.useEffect)(() => {
    open && setTimeout(() => {
      u.current?.focus();
    }, 500);
  }, [open]);
  let j = async () => {
      resetPasswordSettings(), setTimeout(() => {
        window.location.reload();
      }, 500);
    },
    v = async () => {
      try {
        if (!r) return;
        d("");
        let e = false;
        [...x, ...p].filter(e => "string" == typeof e && e.startsWith("encrypted-")).forEach(t => {
          (0, ChatUtilitiesApi.fB)(t, r) && (e = true);
        }), e ? (setDecryptPassword(r), setOpen(false)) : d(Locale.f._({
          id: "jZxGf9"
        }));
      } catch (error) {
        console.error(error), d(Locale.f._({
          id: "jZxGf9"
        }));
      }
    };
  return <DialogApi.f data-element-id={"api-keys-decrypt-dialog"} open={open} setOpen={setOpen} showCloseButton={false}>
      {<form data-element-id={"api-keys-decrypt-form"} onSubmit={e => {
      e.preventDefault(), v();
    }}>
          {[<h2 id={m} className={"text-xl text-center font-semibold text-slate-900 dark:text-white"}>
              {<Translation.O id={"f7sXvi"} />}
            </h2>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1 text-center")}>
              {<Translation.O id={"gLj__H"} />}
            </div>, <div className={"mt-4 space-y-4"}>
              {[<StyledTextInput data-element-id={"api-keys-decrypt-password-input"} type={"password"} placeholder={Locale.f._({
          id: "f7sXvi"
        })} value={r} autoComplete={"off"} aria-labelledby={m} onChange={e => l(e.target.value)} ref={u} />, o ? <div role={"alert"} className={AccountFormStylesApi.w}>
                    {o}
                  </div> : null, <ThemedButton data-element-id={"api-keys-decrypt-unlock-button"} type={"submit"} disabled={!r} className={"w-full"}>
                  {[<LockIcon className={"w-4 h-4"} />, <span>{<Translation.O id={"VAOn4r"} />}</span>]}
                </ThemedButton>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "text-center")}>
                  {<Translation.O id={"-hdF_5"} />}
                </div>, <div className={"flex justify-center"}>
                  {<ConfirmationButton data-element-id={"api-keys-decrypt-reset-button"} onConfirmed={j} className={AccountFormStylesApi.A} confirmText={() => <span>{<Translation.O id={"6foA8n"} />}</span>}>
                      {<span>{<Translation.O id={"z_5ptt"} />}</span>}
                    </ConfirmationButton>}
                </div>]}
            </div>]}
        </form>}
    </DialogApi.f>;
}
