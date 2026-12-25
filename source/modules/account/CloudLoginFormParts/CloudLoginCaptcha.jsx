import "../CloudLoginForm.jsx";
import { resolveApiOrigin } from "../../ChatUtilities.jsx";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";
import { Stack } from "../../components/ui/Stack.jsx";
import { ErrorMessage } from "../../components/ui/ErrorMessage.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";

import { CloudLoginCaptchaPopupButton } from "./CloudLoginCaptchaElements.jsx";
export function CloudLoginCaptcha({
  onVerify,
  onOff,
  onError,
  refreshKey = 0,
}) {
  const { _ } = useLingui();
  const [captchaURL, setCaptchaURL] = useState(null);
  const iframeRef = useRef(null);
  const ref = useRef(null);
  const [captchaStatus, setCaptchaStatus] = useState("loading");
  const [height, setHeight] = useState(0);
  useEffect(() => {
    setCaptchaURL(
      new URL(`${resolveApiOrigin()}/captcha-frame`, window.location.href),
    );
  }, []);
  if (captchaURL) {
    preconnect(captchaURL.origin);
    preconnect("https://challenges.cloudflare.com");
  }
  useEffect(() => {
    onVerify("");
    setHeight(0);
    setCaptchaStatus((previousText) =>
      previousText === "blocked" ? previousText : "loading",
    );
    const timeoutID = setTimeout(() => {
      setCaptchaStatus((previousText) =>
        previousText === "loading" ? "blocked" : previousText,
      );
    }, 8e3);
    return () => clearTimeout(timeoutID);
  }, [onVerify, refreshKey]);
  useEffect(() => {
    if (!captchaURL) return;
    const handleMessage = (messageEvent) => {
      if (
        messageEvent.origin !== captchaURL.origin ||
        messageEvent.data?.type !== "tm-cloud-login-captcha" ||
        (messageEvent.source !== iframeRef.current?.contentWindow &&
          messageEvent.source !== ref.current)
      )
        return;
      const { status, token, height } = messageEvent.data;
      if (status === "off") {
        setCaptchaStatus("off");
        onOff();
        return;
      }
      if (status === "ready") {
        setCaptchaStatus((previousText) =>
          previousText === "blocked" ? previousText : "ready",
        );
      }
      if (status === "error") {
        setCaptchaStatus("error");
        onVerify("");
        onError?.();
      }
      if (
        typeof height == "number" &&
        messageEvent.source === iframeRef.current?.contentWindow
      ) {
        setHeight(height);
      }
      if (typeof token == "string") {
        if (token) {
          setCaptchaStatus((previousText) =>
            previousText === "error" ? "ready" : previousText,
          );
        }
        onVerify(token);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [captchaURL, onError, onOff, onVerify]);
  if (!captchaURL || captchaStatus === "off") return null;
  const matches = height > 4 && captchaStatus !== "error";
  return (
    <Stack fullWidth minZero data-element-id="cloud-login-captcha">
      {matches ? (
        <Paragraph role="status" mb="2" scale="sm" tone="body">
          <Trans id="-_yPwB" /* Complete the check below to continue. */ />
        </Paragraph>
      ) : null}
      <iframe
        ref={iframeRef}
        src={captchaURL.href}
        title={_({
          id: "yHrk88" /* Verification */,
        })}
        className="block w-full border-0"
        style={{
          height,
        }}
        key={refreshKey}
      />
      {captchaStatus === "blocked" ? (
        <CloudLoginCaptchaPopupButton
          type="button"
          onClick={() => {
            ref.current = window.open(
              captchaURL.href,
              "tm-cloud-login-captcha",
              "width=420,height=320",
            );
          }}
          data-element-id="cloud-login-captcha-popup-button"
        >
          <Trans id="sUiYaz" /* Verify in a new window to continue */ />
        </CloudLoginCaptchaPopupButton>
      ) : null}
      {captchaStatus === "error" ? (
        <ErrorMessage role="alert" mt="2">
          <Trans
            id="cPEOrV" /* Verification could not load. Please refresh this page. */
          />
        </ErrorMessage>
      ) : null}
    </Stack>
  );
}
