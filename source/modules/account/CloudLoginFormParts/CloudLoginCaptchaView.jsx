import { LinguiReact, ChatUtilitiesApi } from "../CloudLoginForm.jsx";
import * as React from "react";
import * as ReactDom from "react-dom";
export function CloudLoginCaptchaView({
  onVerify,
  onOff,
  onError,
  refreshKey = 0
}) {
  let {
      _: a
    } = (0, LinguiReact.z)(),
    [d, o] = (0, React.useState)(null),
    iframeRef = (0, React.useRef)(null),
    m = (0, React.useRef)(null),
    [x, f] = (0, React.useState)("loading"),
    [h, p] = (0, React.useState)(0);
  if ((0, React.useEffect)(() => {
    o(new URL(`${(0, ChatUtilitiesApi.resolveApiOrigin)()}/captcha-frame`, window.location.href));
  }, []), d && ((0, ReactDom.preconnect)(d.origin), (0, ReactDom.preconnect)("https://challenges.cloudflare.com")), (0, React.useEffect)(() => {
    onVerify(""), p(0), f(e => "blocked" === e ? e : "loading");
    let t = setTimeout(() => {
      f(e => "loading" === e ? "blocked" : e);
    }, 8e3);
    return () => clearTimeout(t);
  }, [onVerify, refreshKey]), (0, React.useEffect)(() => {
    if (!d) return;
    let t = t => {
      if (t.origin !== d.origin || t.data?.type !== "tm-cloud-login-captcha" || t.source !== iframeRef.current?.contentWindow && t.source !== m.current) return;
      let {
        status,
        token,
        height
      } = t.data;
      if ("off" === status) {
        f("off"), onOff();
        return;
      }
      "ready" === status && f(e => "blocked" === e ? e : "ready"), "error" === status && (f("error"), onVerify(""), onError?.()), "number" == typeof height && t.source === iframeRef.current?.contentWindow && p(height), "string" == typeof token && (token && f(e => "error" === e ? "ready" : e), onVerify(token));
    };
    return window.addEventListener("message", t), () => window.removeEventListener("message", t);
  }, [d, onError, onOff, onVerify]), !d || "off" === x) return null;
  let j = h > 4 && "error" !== x;
  return <div className={"w-full min-w-0"} data-element-id={"cloud-login-captcha"}>
      {[j ? <p role={"status"} className={"mb-2 text-sm text-slate-600 dark:text-slate-400"}>
            {<LinguiReact.O id={"-_yPwB"} />}
          </p> : null, <iframe ref={iframeRef} src={d.href} title={a({
      id: "yHrk88"
    })} className={"block w-full border-0"} style={{
      height: h
    }} key={refreshKey} />, "blocked" === x ? <button type={"button"} onClick={() => {
      m.current = window.open(d.href, "tm-cloud-login-captcha", "width=420,height=320");
    }} data-element-id={"cloud-login-captcha-popup-button"} className={"w-full text-center text-sm font-medium text-blue-500 hover:underline"}>
            {<LinguiReact.O id={"sUiYaz"} />}
          </button> : null, "error" === x ? <p role={"alert"} className={"mt-2 text-sm text-red-500"}>
            {<LinguiReact.O id={"cPEOrV"} />}
          </p> : null]}
    </div>;
}
