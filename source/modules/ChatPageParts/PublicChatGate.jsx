import { LoadingSpinner } from "../icons/LoadingSpinner.jsx";
import { ThemedButton } from "../ui/ThemedButton.jsx";
import * as React from "react";
import { Locale, ThemedButtonApi, Translation, LoadingSpinnerApi } from "../ChatPage.jsx";
import * as ReactJsxRuntime from "react/jsx-runtime";
export function PublicChatGate({
  verifyURL,
  allowMemberLogin,
  children
}) {
  let [a, n] = (0, React.useState)(false),
    [i, r] = (0, React.useState)(false),
    [l, o] = (0, React.useState)(""),
    [d, c] = (0, React.useState)(0),
    u = (0, React.useCallback)(async e => {
      try {
        let t = await fetch("/api/hosted-users/public-session", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(e ? {
            pass: e
          } : {})
        });
        if (t.ok) return void n(true);
        o(403 === t.status ? Locale.f._({
          id: "3i1D2L"
        }) : Locale.f._({
          id: "Na5tbm"
        }));
      } catch {
        o(Locale.f._({
          id: "Na5tbm"
        }));
      }
    }, []);
  return ((0, React.useEffect)(() => {
    if (!verifyURL) return void u(null);
    let origin = new URL(verifyURL).origin,
      s = e => {
        e.origin === origin && (e.data?.type === "typingmind-public-chat-pass" ? (clearTimeout(a), u(e.data.pass)) : e.data?.type === "typingmind-public-chat-pass-error" && o(Locale.f._({
          id: "3i1D2L"
        })));
      };
    window.addEventListener("message", s);
    let a = setTimeout(() => o(Locale.f._({
      id: "X9iU0j"
    })), 6e4);
    return () => {
      window.removeEventListener("message", s), clearTimeout(a);
    };
  }, [verifyURL, u, d]), a || i) ? children : <main data-element-id={"public-chat-session-gate"} className={"flex min-h-dvh flex-col items-center justify-center gap-4 bg-white px-6 text-center"}>
      {[l ? <ReactJsxRuntime.Fragment>
            {[<p role={"alert"} className={"max-w-sm text-sm text-red-600"}>
                {l}
              </p>, <ThemedButton data-element-id={"public-chat-session-retry-button"} onClick={() => {
        o(""), c(e => e + 1);
      }} className={"!text-sm"}>
                {<Translation.O id={"KDw4GX"} />}
              </ThemedButton>]}
          </ReactJsxRuntime.Fragment> : <div role={"status"} className={"flex items-center gap-2 text-sm text-slate-600"}>
            {[<LoadingSpinner className={"h-4 w-4"} />, <Translation.O id={"N4vnGT"} />]}
          </div>, allowMemberLogin ? <button type={"button"} data-element-id={"public-chat-session-member-login-button"} onClick={() => r(true)} className={"text-sm text-slate-600 underline hover:text-slate-900"}>
            {<Translation.O id={"oiVyaD"} />}
          </button> : null, verifyURL && !l ? <iframe data-element-id={"public-chat-verify-frame"} title={Locale.f._({
      id: "yHrk88"
    })} src={verifyURL} className={"h-20 w-[320px] border-0"} key={d} /> : null]}
    </main>;
}
