import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { StyledTextInput } from "../ui/StyledTextInput.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { ShieldIcon } from "../icons/ShieldIcon.jsx";
import { Translation, ah, handlePathBody, ShieldIconApi, AccountFormStylesApi, ChatUtilitiesApi, WarningTriangleIconApi, ThemedButtonApi, StyledTextInputApi, LoadingSpinnerApi } from "../ChatPage.jsx";
import * as React from "react";
export function TrustConnection({
  maskedEmail,
  connectionType,
  connectionName,
  onVerified,
  onStartOver
}) {
  let {
      _: i
    } = (0, Translation.z)(),
    [r, l] = (0, React.useState)(""),
    [readOnly, setReadOnly] = (0, React.useState)(false),
    [c, u] = (0, React.useState)(false),
    [m, x] = (0, React.useState)(""),
    [p, f] = (0, React.useState)(""),
    [b, j] = (0, React.useState)(false),
    v = (0, React.useRef)(null),
    w = (0, React.useId)(),
    y = (0, React.useId)(),
    k = (0, React.useId)(),
    N = i({
      id: "fWsBTs"
    }),
    C = "sso" === connectionType ? i({
      id: "YEOVrT"
    }) : i({
      id: "b_j06W"
    }),
    _ = 8 === r.length && !readOnly && !c;
  (0, React.useEffect)(() => {
    v.current?.focus();
  }, []);
  let O = ({
      json
    }) => {
      ah.includes(json?.error) && j(true), x(json?.userMessage || N);
    },
    S = async e => {
      if (e.preventDefault(), _) {
        setReadOnly(true), x(""), f("");
        try {
          let e = await handlePathBody({
            path: "/verify",
            body: {
              code: r
            }
          });
          if (!e.ok) {
            O(e), v.current?.select(), setReadOnly(false);
            return;
          }
          onVerified({
            redirectPath: e.json.redirectPath || null,
            mfaRequired: !!e.json.mfaRequired
          });
        } catch (error) {
          console.error(error), x(N), setReadOnly(false);
        }
      }
    },
    L = async () => {
      u(true), x(""), f("");
      try {
        let e = await handlePathBody({
          path: "/send",
          body: {}
        });
        if (!e.ok) return void O(e);
        l(""), f(i({
          id: "ATIgpm"
        })), v.current?.focus();
      } catch (error) {
        console.error(error), x(N);
      } finally {
        u(false);
      }
    };
  return <div data-element-id={"login-connection-trust-panel"} className={"my-4"}>
      {[<div className={"mb-4 flex items-start gap-3"}>
          {[<ShieldIcon className={"mt-0.5 h-5 w-5 shrink-0 text-slate-500 dark:text-slate-400"} aria-hidden={"true"} />, <h3 className={AccountFormStylesApi.K}>{<Translation.O id={"6uNoaV"} />}</h3>]}
        </div>, b ? <div>
            {[<div role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.E, "flex items-start gap-2")}>
                {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <span>{m}</span>]}
              </div>, <ThemedButton data-element-id={"login-connection-trust-start-over-button"} className={"mt-4 !h-11 w-full !text-sm"} theme={"slate"} onClick={onStartOver}>
                {<Translation.O id={"i88wdJ"} />}
              </ThemedButton>]}
          </div> : <form data-element-id={"login-connection-trust-form"} onSubmit={S} noValidate={true} className={"flex flex-col gap-2"}>
            {[<p id={y} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mb-2")}>
                {<Translation.O id={"Q_P2Af"} values={{
          connectionName,
          connectionKind: C,
          maskedEmail
        }} components={{
          0: <strong className={"break-words font-semibold text-slate-900 dark:text-white"} />,
          1: <strong className={"break-all font-semibold text-slate-900 dark:text-white"} />
        }} />}
              </p>, <label htmlFor={w} className={AccountFormStylesApi.P}>
                {<Translation.O id={"4rEOLU"} />}
              </label>, <StyledTextInput data-element-id={"login-connection-trust-code-input"} ref={v} id={w} name={"one-time-code"} inputMode={"numeric"} autoComplete={"one-time-code"} autoCapitalize={"off"} spellCheck={false} placeholder={"12345678"} aria-describedby={m ? `${y} ${k}` : y} aria-invalid={!!m || void 0} className={"font-mono tracking-widest"} value={r} readOnly={readOnly} onChange={e => l(e.target.value.replace(/\D/g, "").slice(0, 8))} />, <div className={"flex flex-col items-start"}>
                {<button type={"button"} data-element-id={"login-connection-trust-resend-button"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.r, "-my-2.5 py-2.5")} onClick={L} disabled={c || readOnly}>
                    {<Translation.O id={"YQG-gM"} />}
                  </button>}
              </div>, <div aria-live={"polite"}>
                {[m ? <div id={k} role={"alert"} className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.w, "mt-2 flex items-start gap-2")}>
                      {[<WarningTriangleIcon className={"mt-0.5 h-4 w-4 shrink-0"} />, <div className={"min-w-0 flex-1"}>{m}</div>]}
                    </div> : null, p && !m ? <div className={(0, ChatUtilitiesApi.joinClassNames)(AccountFormStylesApi.k, "mt-2")}>{p}</div> : null]}
              </div>, <div className={"mt-2 flex flex-col gap-2"}>
                {[<ThemedButton data-element-id={"login-connection-trust-submit-button"} type={"submit"} theme={"slate"} className={"w-full !h-11 !text-sm"} disabled={!_}>
                    {[readOnly ? <LoadingSpinner /> : null, <Translation.O id={"xGVfLh"} />]}
                  </ThemedButton>, <ThemedButton data-element-id={"login-connection-trust-cancel-button"} theme={"transparent"} className={"w-full !h-11 !text-sm"} onClick={onStartOver} disabled={readOnly}>
                    {<Translation.O id={"dEgA5A"} />}
                  </ThemedButton>]}
              </div>]}
          </form>]}
    </div>;
}
