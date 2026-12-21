import { ThemedButton } from "../ui/ThemedButton.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { LabeledCheckbox } from "../ui/LabeledCheckbox.jsx";
import { useProviderSettings, useUserProfiles, ProviderSettingsHookApi, ChatUtilitiesApi, LinguiCore, WidthHeightView, LinguiReact, AccountFormStylesApi, LabeledCheckboxApi, StyledTextInputApi, ThemedButtonApi } from "../ProviderSettings.jsx";
import * as React from "react";
export function ApiKeysEncryptCheckboxView({
  selectedProfile,
  setSelectedProfile
}) {
  let [providerSettings, setProviderSettings] = useProviderSettings({}),
    [userProfiles, setUserProfiles] = useUserProfiles([]),
    {
      providers
    } = (0, ProviderSettingsHookApi.f)(),
    w = providers.flatMap(e => {
      let t = e.settingDefinitions || [];
      return t.length ? t.filter(e => "password" === e.type).map(t => ({
        providerID: e.id,
        name: t.name
      })) : [];
    }),
    k = w.map(({
      providerID,
      name
    }) => providerSettings?.[providerID]?.[name] || "").filter(Boolean),
    j = e => w.map(({
      providerID,
      name
    }) => e?.[providerID]?.[name] || "").filter(Boolean),
    C = selectedProfile ? j(selectedProfile.providerSettings) : [],
    [D, E] = (0, React.useState)(""),
    L = (0, React.useId)(),
    [S, N] = (0, React.useState)(() => {
      let e = k.some(e => "string" == typeof e && e.startsWith("encrypted-")),
        t = C.some(e => "string" == typeof e && e.startsWith("encrypted-"));
      return e || t;
    }),
    [M, O] = (0, React.useState)(""),
    R = selectedProfile ? C.filter(Boolean).length > 0 : k.length > 0,
    T = e => (0, ChatUtilitiesApi.o8)(e, M),
    I = async () => {
      E("");
      let t = [...k];
      if (userProfiles.forEach(e => {
        e?.providerSettings && t.push(...j(e.providerSettings));
      }), t.filter(e => e && "string" == typeof e && e.startsWith("encrypted-")).some(e => !((e, t) => {
        try {
          return (0, ChatUtilitiesApi.fB)(e, t);
        } catch (error) {
          return console.error(error), false;
        }
      })(e, M))) return void E(LinguiCore.f._({
        id: "VoO3VA"
      }));
      if (selectedProfile) {
        let t = selectedProfile.id,
          n = e => {
            if (!e || e.id !== t) return e;
            let n = {
              ...(e.providerSettings || {})
            };
            return w.forEach(({
              providerID,
              name
            }) => {
              let i = e.providerSettings?.[providerID]?.[name];
              i && !i.startsWith("encrypted-") && (n[providerID] = {
                ...(n[providerID] || {}),
                [name]: T(i)
              });
            }), {
              ...e,
              providerSettings: n
            };
          };
        setUserProfiles(e => Array.isArray(e) ? e.map(n) : e), setSelectedProfile(n);
      } else setProviderSettings((e = {}) => {
        let t = {
          ...e
        };
        return w.forEach(({
          providerID,
          name
        }) => {
          let r = t[providerID] || {},
            i = r[name];
          i && !i.startsWith("encrypted-") && (t[providerID] = {
            ...r,
            [name]: T(i)
          });
        }), t;
      });
      O("");
    },
    P = k.map(e => ({
      hasKey: !!e,
      isEncrypted: e && e.startsWith("encrypted-")
    })),
    A = C.map(e => ({
      hasKey: !!e,
      isEncrypted: e && e.startsWith("encrypted-")
    })),
    W = (selectedProfile ? A : P).filter(e => e.hasKey && !e.isEncrypted).length,
    z = [...P, ...A].filter(e => e.isEncrypted).length > 0,
    B = R && 0 === W,
    F = R && W > 0;
  return ((0, React.useEffect)(() => {
    z && N(true);
  }, [z]), R) ? B ? <div className={"space-y-1 text-center"}>
        {[<div className={"flex items-center justify-center gap-1 text-sm font-semibold text-green-600 dark:text-green-400"}>
            {[<WidthHeightView className={"h-4 w-4 shrink-0"} />, <LinguiReact.O id={"uxcgu1"} />]}
          </div>, <div className={AccountFormStylesApi.k}>{<LinguiReact.O id={"iK_LRS"} />}</div>]}
      </div> : <div className={"space-y-4"}>
        {[z && F ? <div className={AccountFormStylesApi.E}>
              {<LinguiReact.O id={"Ud2w4n"} values={{
        unencryptedKeys: W
      }} />}
            </div> : null, z ? null : <LabeledCheckbox data-element-id={"api-keys-encrypt-checkbox"} containerClassName={"justify-center"} checked={S} onChange={e => N(e.target.checked)} label={<LinguiReact.O id={"6NbliF"} />} />, S ? <div className={"space-y-2"}>
              {[<div>
                  {[<label className={AccountFormStylesApi.P} htmlFor={L}>
                      {<LinguiReact.O id={"f7sXvi"} />}
                    </label>, <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                      {<LinguiReact.O id={"OnFMha"} />}
                    </div>]}
                </div>, <StyledTextInput data-element-id={"api-keys-encrypt-password-input"} id={L} type={"password"} placeholder={LinguiCore.f._({
        id: "f7sXvi"
      })} value={M} autoComplete={"off"} onChange={e => O(e.target.value)} onKeyDown={e => {
        "Enter" === e.key && (e.preventDefault(), I());
      }} />, D ? <div role={"alert"} className={AccountFormStylesApi.w}>
                    {D}
                  </div> : null, <div className={"flex justify-center"}>
                  {<ThemedButton data-element-id={"api-keys-encrypt-lock-button"} onClick={I} disabled={!M} type={"submit"}>
                      {[<WidthHeightView className={"w-4 h-4"} />, <span>{<LinguiReact.O id={"HD2Tiz"} />}</span>]}
                    </ThemedButton>}
                </div>]}
            </div> : null]}
      </div> : null;
}
