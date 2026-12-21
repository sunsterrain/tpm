import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactDom from "react-dom";
export function CloudLoginCaptchaView({
  onVerify,
  onOff,
  onError,
  refreshKey = 0,
}) {
  let { _: a } = useLingui(),
    [d, o] = React.useState(null),
    iframeRef = React.useRef(null),
    m = React.useRef(null),
    [x, f] = React.useState("loading"),
    [h, p] = React.useState(0);
  React.useEffect(() => {
    o(new URL(`${resolveApiOrigin()}/captcha-frame`, window.location.href));
  }, []);
  if (d) {
    (0, ReactDom.preconnect)(d.origin);
    (0, ReactDom.preconnect)("https://challenges.cloudflare.com");
  }
  React.useEffect(() => {
    onVerify("");
    p(0);
    f((e) => ("blocked" === e ? e : "loading"));
    let t = setTimeout(() => {
      f((e) => ("loading" === e ? "blocked" : e));
    }, 8e3);
    return () => clearTimeout(t);
  }, [onVerify, refreshKey]);
  React.useEffect(() => {
    if (!d) return;
    let t = (t) => {
      if (
        t.origin !== d.origin ||
        t.data?.type !== "tm-cloud-login-captcha" ||
        (t.source !== iframeRef.current?.contentWindow &&
          t.source !== m.current)
      )
        return;
      let { status, token, height } = t.data;
      if ("off" === status) {
        f("off");
        onOff();
        return;
      }
      "ready" === status && f((e) => ("blocked" === e ? e : "ready"));
      if ("error" === status) {
        f("error");
        onVerify("");
        onError?.();
      }
      "number" == typeof height &&
        t.source === iframeRef.current?.contentWindow &&
        p(height);
      if ("string" == typeof token) {
        token && f((e) => ("error" === e ? "ready" : e));
        onVerify(token);
      }
    };
    window.addEventListener("message", t);
    return () => window.removeEventListener("message", t);
  }, [d, onError, onOff, onVerify]);
  if (!d || "off" === x) return null;
  let j = h > 4 && "error" !== x;
  return (
    <div className="w-full min-w-0" data-element-id="cloud-login-captcha">
      {j ? (
        <p
          role="status"
          className="mb-2 text-sm text-slate-600 dark:text-slate-400"
        >
          <Trans id="-_yPwB" />
        </p>
      ) : null}
      <iframe
        ref={iframeRef}
        src={d.href}
        title={a({
          id: "yHrk88",
        })}
        className="block w-full border-0"
        style={{
          height: h,
        }}
        key={refreshKey}
      />
      {"blocked" === x ? (
        <button
          type="button"
          onClick={() => {
            m.current = window.open(
              d.href,
              "tm-cloud-login-captcha",
              "width=420,height=320",
            );
          }}
          data-element-id="cloud-login-captcha-popup-button"
          className="w-full text-center text-sm font-medium text-blue-500 hover:underline"
        >
          <Trans id="sUiYaz" />
        </button>
      ) : null}
      {"error" === x ? (
        <p role="alert" className="mt-2 text-sm text-red-500">
          <Trans id="cPEOrV" />
        </p>
      ) : null}
    </div>
  );
}
