import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import * as React from "react";
import * as ReactDom from "react-dom";
import { Stack } from "../../components/ui/Stack.jsx";
import { Text } from "../../components/ui/Text.jsx";
import { Button } from "../../components/ui/Button.jsx";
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
        <Text as="p" role="status" mb="2" scale="sm" tone="body">
          <Trans id="-_yPwB" />
        </Text>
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
        <Button
          type="button"
          onClick={() => {
            ref.current = window.open(
              state.href,
              "tm-cloud-login-captcha",
              "width=420,height=320",
            );
          }}
          data-element-id="cloud-login-captcha-popup-button"
          variant="link"
          weight="medium"
          fullWidth
          scale="sm"
          align="center"
        >
          <Trans id="sUiYaz" />
        </Button>
      ) : null}
      {text === "error" ? (
        <Text as="p" role="alert" mt="2" scale="sm" tone="error">
          <Trans id="cPEOrV" />
        </Text>
      ) : null}
    </Stack>
  );
}
