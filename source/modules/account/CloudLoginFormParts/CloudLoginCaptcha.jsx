import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";
import { Stack } from "../../components/ui/Stack.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { LinkButton } from "../../components/ui/LinkButton.jsx";
export function CloudLoginCaptcha({
  onVerify,
  onOff,
  onError,
  refreshKey = 0,
}) {
  const { _ } = useLingui();
  const [state, setState] = useState(null);
  const iframeRef = useRef(null);
  const ref = useRef(null);
  const [text, setText] = useState("loading");
  const [count, setCount] = useState(0);
  useEffect(() => {
    setState(
      new URL(`${resolveApiOrigin()}/captcha-frame`, window.location.href),
    );
  }, []);
  if (state) {
    preconnect(state.origin);
    preconnect("https://challenges.cloudflare.com");
  }
  useEffect(() => {
    onVerify("");
    setCount(0);
    setText((previousText) =>
      previousText === "blocked" ? previousText : "loading",
    );
    const setTimeoutResult = setTimeout(() => {
      setText((previousText) =>
        previousText === "loading" ? "blocked" : previousText,
      );
    }, 8e3);
    return () => clearTimeout(setTimeoutResult);
  }, [onVerify, refreshKey]);
  useEffect(() => {
    if (!state) return;
    const handleMessage = (messageEvent) => {
      if (
        messageEvent.origin !== state.origin ||
        messageEvent.data?.type !== "tm-cloud-login-captcha" ||
        (messageEvent.source !== iframeRef.current?.contentWindow &&
          messageEvent.source !== ref.current)
      )
        return;
      const { status, token, height } = messageEvent.data;
      if (status === "off") {
        setText("off");
        onOff();
        return;
      }
      if (status === "ready") {
        setText((previousText) =>
          previousText === "blocked" ? previousText : "ready",
        );
      }
      if (status === "error") {
        setText("error");
        onVerify("");
        onError?.();
      }
      if (
        typeof height == "number" &&
        messageEvent.source === iframeRef.current?.contentWindow
      ) {
        setCount(height);
      }
      if (typeof token == "string") {
        if (token) {
          setText((previousText) =>
            previousText === "error" ? "ready" : previousText,
          );
        }
        onVerify(token);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [state, onError, onOff, onVerify]);
  if (!state || text === "off") return null;
  const matches = count > 4 && text !== "error";
  return (
    <Stack fullWidth minZero data-element-id="cloud-login-captcha">
      {matches ? (
        <Paragraph role="status" mb="2" scale="sm" tone="body">
          <Trans id="-_yPwB" /* Complete the check below to continue. */ />
        </Paragraph>
      ) : null}
      <iframe
        ref={iframeRef}
        src={state.href}
        title={_({
          id: "yHrk88" /* Verification */,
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
          <Trans id="sUiYaz" /* Verify in a new window to continue */ />
        </LinkButton>
      ) : null}
      {text === "error" ? (
        <ErrorMessage role="alert" mt="2">
          <Trans
            id="cPEOrV" /* Verification could not load. Please refresh this page. */
          />
        </ErrorMessage>
      ) : null}
    </Stack>
  );
}
