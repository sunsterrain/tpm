import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactDom from "react-dom";
import { CloudLoginCaptcha } from "../../components/layout/CloudLoginCaptcha.jsx";
import { CloudLoginCaptchaPopupButton } from "../../components/buttons/CloudLoginCaptchaPopupButton.jsx";
export function CloudLoginCaptchaView({
  onVerify,
  onOff,
  onError,
  refreshKey = 0,
}) {
  let { _: _ } = useLingui(),
    [state, setState] = React.useState(null),
    iframeRef = React.useRef(null),
    ref = React.useRef(null),
    [text, setText] = React.useState("loading"),
    [count, setCount] = React.useState(0);
  React.useEffect(() => {
    setState(
      new URL(`${resolveApiOrigin()}/captcha-frame`, window.location.href),
    );
  }, []);
  if (state) {
    (0, ReactDom.preconnect)(state.origin);
    (0, ReactDom.preconnect)("https://challenges.cloudflare.com");
  }
  React.useEffect(() => {
    onVerify("");
    setCount(0);
    setText((previousText) =>
      "blocked" === previousText ? previousText : "loading",
    );
    let setTimeoutResult = setTimeout(() => {
      setText((previousText) =>
        "loading" === previousText ? "blocked" : previousText,
      );
    }, 8e3);
    return () => clearTimeout(setTimeoutResult);
  }, [onVerify, refreshKey]);
  React.useEffect(() => {
    if (!state) return;
    let handleMessage = (value) => {
      if (
        value.origin !== state.origin ||
        value.data?.type !== "tm-cloud-login-captcha" ||
        (value.source !== iframeRef.current?.contentWindow &&
          value.source !== ref.current)
      )
        return;
      let { status, token, height } = value.data;
      if ("off" === status) {
        setText("off");
        onOff();
        return;
      }
      "ready" === status &&
        setText((previousText) =>
          "blocked" === previousText ? previousText : "ready",
        );
      if ("error" === status) {
        setText("error");
        onVerify("");
        onError?.();
      }
      "number" == typeof height &&
        value.source === iframeRef.current?.contentWindow &&
        setCount(height);
      if ("string" == typeof token) {
        token &&
          setText((previousText) =>
            "error" === previousText ? "ready" : previousText,
          );
        onVerify(token);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [state, onError, onOff, onVerify]);
  if (!state || "off" === text) return null;
  let matches = count > 4 && "error" !== text;
  return (
    <CloudLoginCaptcha>
      {matches ? (
        <p
          role="status"
          className="mb-2 text-sm text-slate-600 dark:text-slate-400"
        >
          <Trans id="-_yPwB" />
        </p>
      ) : null}
      <iframe
        ref={iframeRef}
        src={state.href}
        title={_({
          id: "yHrk88",
        })}
        className="block w-full border-0"
        style={{
          height: count,
        }}
        key={refreshKey}
      />
      {"blocked" === text ? (
        <CloudLoginCaptchaPopupButton
          type="button"
          onClick={() => {
            ref.current = window.open(
              state.href,
              "tm-cloud-login-captcha",
              "width=420,height=320",
            );
          }}
        >
          <Trans id="sUiYaz" />
        </CloudLoginCaptchaPopupButton>
      ) : null}
      {"error" === text ? (
        <p role="alert" className="mt-2 text-sm text-red-500">
          <Trans id="cPEOrV" />
        </p>
      ) : null}
    </CloudLoginCaptcha>
  );
}
