import { ThemedButton } from "../ui/ThemedButton.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { MountEffectHook } from "../ui/MountEffectHook.jsx";
import { Translation, MfaVerificationFormSection1, MountEffectHookApi, ChatUtilitiesApi, AccountFormStylesApi, LoadingSpinnerApi, DialogApi, ShieldIconApi, HeadlessuiReact3, ThemedButtonApi, MfaMethodChooserApi, MfaRecoveryCodesPanelSection1, MfaProofFormApi, MfaRecoveryCodesPanelApi, MfaProofFormSection2 } from "../ChatPage.jsx";
import * as React from "react";
export function MfaRequired({
  requirement,
  workspaceName,
  onLogout,
  logoutClearsLocalData = false
}) {
  let {
      _: n
    } = (0, Translation.z)(),
    i = requirement?.state === "verify_required",
    [r, l] = (0, React.useState)(i ? "verify" : "intro"),
    [codes, setCodes] = (0, React.useState)(null),
    [entryName, setEntryName] = (0, React.useState)(null),
    [m, x] = (0, React.useState)(false),
    [error, setError] = (0, React.useState)(null),
    [b, j] = (0, React.useState)(null),
    [v, w] = (0, React.useState)(false),
    [y, k] = (0, React.useState)(false),
    [N, C] = (0, React.useState)(false),
    [_, O] = (0, React.useState)(null),
    [S, L] = (0, React.useState)(null),
    [M, I] = (0, React.useState)(false),
    [A, P] = (0, React.useState)(false);
  (0, React.useEffect)(() => {
    C(true);
  }, []);
  let D = async () => {
    I(false);
    let {
      ok: e,
      json
    } = await (0, MfaVerificationFormSection1.K)({
      path: "",
      method: "GET"
    });
    e ? L(json) : I(true);
  };
  (0, MountEffectHook)(() => {
    P((0, MfaVerificationFormSection1.h)()), D();
  });
  let U = !!S?.totp,
    z = A && (M || (0, MfaVerificationFormSection1._)(S).length > 0),
    F = !!S && !U && (S.passkeys?.items || []).length > 0 && !z,
    B = A && !!S?.passkeys?.canAddHere,
    q = !!S || M,
    W = ({
      codes: e,
      name
    }) => {
      e ? (setEntryName(name), setCodes(e), l("codes")) : G();
    },
    G = () => {
      w(true), window.location.reload();
    },
    K = async () => {
      (!logoutClearsLocalData || window.confirm(n({
        id: "R446Bm"
      }))) && (k(true), await onLogout());
    },
    V = async e => {
      x(true), setError(null);
      let {
        ok: t,
        json
      } = await (0, MfaVerificationFormSection1.K)({
        path: "/verify",
        body: e
      });
      if (!t) {
        setError((0, MfaVerificationFormSection1.G)({
          json,
          method: e.method
        })), x(false);
        return;
      }
      if ("number" == typeof json.recoveryCodesRemaining) {
        x(false), j(json.recoveryCodesRemaining), l("codesLeft");
        return;
      }
      G();
    },
    Y = workspaceName || "TypingMind",
    J = _ || (z ? "passkey" : U || M ? "totp" : "recovery_code"),
    Z = workspaceName ? <Translation.O id={"3hDrj-"} values={{
      workspaceName
    }} /> : <Translation.O id={"z5n1Xp"} />,
    X = <button type={"button"} data-element-id={"mfa-required-log-out-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "-my-2.5 py-2.5")} disabled={y} onClick={K}>
        {[y ? <LoadingSpinner /> : null, <Translation.O id={"FgAxTj"} />]}
      </button>;
  return <div data-element-id={"mfa-required-screen"} className={"min-h-[100svh] bg-slate-50 dark:bg-slate-950"}>
      {<DialogApi.f data-element-id={"mfa-required-dialog"} wide={true} open={N} setOpen={() => {}} showCloseButton={false}>
          {["intro" === r ? <div data-element-id={"mfa-required-intro-panel"}>
                {[<ShieldIcon aria-hidden={"true"} className={"mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"} />, <HeadlessuiReact3.F as={"h2"} className={"break-words text-xl font-semibold text-slate-900 dark:text-white"}>
                    {Z}
                  </HeadlessuiReact3.F>, <p className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                    {B ? <Translation.O id={"uiB1qy"} values={{
            workspaceLabel: Y
          }} /> : <Translation.O id={"H8qvcU"} values={{
            workspaceLabel: Y
          }} />}
                  </p>, <ThemedButton data-element-id={"mfa-required-set-up-button"} className={"mt-5 w-full"} disabled={!q} onClick={() => l(B ? "choose" : "setup")}>
                    {<Translation.O id={"TqD3H5"} />}
                  </ThemedButton>, <div className={"mt-4 flex justify-end"}>{X}</div>]}
              </div> : null, "choose" === r ? <MfaMethodChooserApi.f inDialog={true} passkeyDomain={S?.passkeys?.domainHere} cancelLabel={n({
        id: "iH8pgl"
      })} onCancel={() => l("intro")} onChoose={e => l("passkey" === e ? "firstPasskey" : "setup")} /> : null, "setup" === r ? <MfaRecoveryCodesPanelSection1.f inDialog={true} onCancel={() => l("intro")} onConfirmed={({
        recoveryCodes,
        entryName: t
      }) => W({
        codes: recoveryCodes,
        name: t
      })} /> : null, "firstPasskey" === r ? <MfaProofFormApi.f inDialog={true} isFirstFactor={true} domain={S?.passkeys?.domainHere} needsCode={false} onCancel={() => l("intro")} onAdded={({
        recoveryCodes
      }) => W({
        codes: recoveryCodes,
        name: null
      })} /> : null, "codes" === r && codes ? <MfaRecoveryCodesPanelApi.f inDialog={true} codes={codes} entryName={entryName} onDone={G} /> : null, "verify" === r ? <div data-element-id={"mfa-required-verify-panel"}>
                {[<ShieldIcon aria-hidden={"true"} className={"mb-3 h-6 w-6 text-slate-500 dark:text-slate-400"} />, <HeadlessuiReact3.F as={"h2"} className={"break-words text-xl font-semibold text-slate-900 dark:text-white"}>
                    {Z}
                  </HeadlessuiReact3.F>, <p className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1 mb-4")}>
                    {q ? "passkey" === J ? <Translation.O id={"hxKpuw"} /> : "recovery_code" === J ? <Translation.O id={"Cdqn2p"} /> : <Translation.O id={"rgS32K"} /> : null}
                  </p>, q ? <MfaProofFormSection2.f data-element-id={"mfa-required-verify-form"} submitLabel={n({
          id: "xGVfLh"
        })} showHelp={false} hasAuthenticator={U || M} canUsePasskey={z} onMethodChange={O} fullWidthSubmit={true} onSubmit={V} loading={m || v} error={error} /> : <div role={"status"} aria-label={n({
          id: "yQE2r9"
        })} className={"flex min-h-[8rem] items-center justify-center"}>
                      {<LoadingSpinner />}
                    </div>, F ? <p data-element-id={"mfa-required-passkey-elsewhere-note"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-4")}>
                      {A ? <Translation.O id={"UwgguB"} values={{
            workspaceLabel: Y
          }} /> : <Translation.O id={"60xVyt"} values={{
            workspaceLabel: Y
          }} />}
                    </p> : null, q && "recovery_code" === J ? <p className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-4 border-t border-slate-200 pt-4 dark:border-white/10")}>
                      {<Translation.O id={"BQbOTn"} values={{
            workspaceLabel: Y
          }} />}
                    </p> : null, <div className={"mt-4 flex justify-end"}>{X}</div>]}
              </div> : null, "codesLeft" === r ? <div data-element-id={"mfa-required-codes-left-panel"}>
                {[<HeadlessuiReact3.F as={"h2"} className={"text-xl font-semibold text-slate-900 dark:text-white"}>
                    {0 === b ? <Translation.O id={"DKqNKj"} /> : 1 === b ? <Translation.O id={"B39-9u"} /> : <Translation.O id={"WEtkTA"} values={{
            remainingCodes: b
          }} />}
                  </HeadlessuiReact3.F>, b <= MfaVerificationFormSection1.p ? <p className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-1")}>
                      {<Translation.O id={"OFrY7i"} />}
                    </p> : null, <ThemedButton data-element-id={"mfa-required-continue-button"} className={"mt-5 w-full"} disabled={v} onClick={G}>
                    {[v ? <LoadingSpinner /> : null, <Translation.O id={"xGVfLh"} />]}
                  </ThemedButton>]}
              </div> : null]}
        </DialogApi.f>}
    </div>;
}
