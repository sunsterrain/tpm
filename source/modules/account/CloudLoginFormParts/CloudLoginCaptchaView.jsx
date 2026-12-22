import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import { preconnect } from "react-dom";
import { Stack } from "../../components/ui/Stack.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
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
    preconnect(state.origin);
    preconnect("https://challenges.cloudflare.com");
  }
  React.useEffect(() => {
    onVerify("");
    setCount(0);
    setText((previousText) =>
      previousText === "blocked" ? previousText : "loading",
    );
    let setTimeoutResult = setTimeout(() => {
      setText((previousText) =>
        previousText === "loading" ? "blocked" : previousText,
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
      if (status === "off") {
        setText("off");
        onOff();
        return;
      }
      status === "ready" &&
        setText((previousText) =>
          previousText === "blocked" ? previousText : "ready",
        );
      if (status === "error") {
        setText("error");
        onVerify("");
        onError?.();
      }
      typeof height == "number" &&
        value.source === iframeRef.current?.contentWindow &&
        setCount(height);
      if (typeof token == "string") {
        token &&
          setText((previousText) =>
            previousText === "error" ? "ready" : previousText,
          );
        onVerify(token);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [state, onError, onOff, onVerify]);
  if (!state || text === "off") return null;
  let matches = count > 4 && text !== "error";
  return (
    <Stack fullWidth minZero data-element-id="cloud-login-captcha">
      {matches ? (
        <Paragraph role="status" mb="2" scale="sm" tone="body">
          <Trans id="-_yPwB" />
        </Paragraph>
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
      {text === "blocked" ? (
        <LinkButton
          type="button"
          onClick={() => {
            ref.current = window.open(
              state.href,
              "tm-cloud-login-captcha",
              "width=420,height=320",
            );
          }}
          data-element-id="cloud-login-captcha-popup-button"
          weight="medium"
          fullWidth
          scale="sm"
          align="center"
        >
          <Trans id="sUiYaz" />
        </LinkButton>
      ) : null}
      {text === "error" ? (
        <ErrorMessage role="alert" mt="2">
          <Trans id="cPEOrV" />
        </ErrorMessage>
      ) : null}
    </Stack>
  );
}
