import { Box } from "../../shared/ui/Box.tsx";
import { resolveApiOrigin } from "../../services/api/appUrls.ts";
import { useLingui, Trans } from "@lingui/react";
import { useEffect, useRef, useState } from "react";
import { preconnect } from "react-dom";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import type { ComponentProps } from "react";

function CloudLoginCaptchaPopupButton(props: ComponentProps<typeof LinkButton>) {
  return <LinkButton weight="medium" fullWidth scale="sm" align="center" {...props} />;
}

interface CloudLoginCaptchaProps {
  onVerify: (token: string) => void;
  onOff: () => void;
  onError: () => void;
  refreshKey?: number;
}

export function CloudLoginCaptcha({
  onVerify,
  onOff,
  onError,
  refreshKey = 0,
}: CloudLoginCaptchaProps) {
  const { _ } = useLingui();
  const [captchaURL, setCaptchaURL] = useState<URL | null>(null);
  const iframeRef = useRef<HTMLIFrameElement | null>(null);
  const ref = useRef<Window | null>(null);
  const [captchaStatus, setCaptchaStatus] = useState("loading");
  const [height, setHeight] = useState(0);
  useEffect(() => {
    setCaptchaURL(new URL(`${resolveApiOrigin()}/captcha-frame`, window.location.href));
  }, []);
  if (captchaURL) {
    preconnect(captchaURL.origin);
    preconnect("https://challenges.cloudflare.com");
  }
  useEffect(() => {
    onVerify("");
    setHeight(0);
    setCaptchaStatus((previousText) => (previousText === "blocked" ? previousText : "loading"));
    const timeoutID = setTimeout(() => {
      setCaptchaStatus((previousText) => (previousText === "loading" ? "blocked" : previousText));
    }, 8000);
    return () => clearTimeout(timeoutID);
  }, [onVerify, refreshKey]);
  useEffect(() => {
    if (!captchaURL) return;
    const handleMessage = (messageEvent: MessageEvent<any>) => {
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
        setCaptchaStatus((previousText) => (previousText === "blocked" ? previousText : "ready"));
      }
      if (status === "error") {
        setCaptchaStatus("error");
        onVerify("");
        onError?.();
      }
      if (typeof height == "number" && messageEvent.source === iframeRef.current?.contentWindow) {
        setHeight(height);
      }
      if (typeof token == "string") {
        if (token) {
          setCaptchaStatus((previousText) => (previousText === "error" ? "ready" : previousText));
        }
        onVerify(token);
      }
    };
    window.addEventListener("message", handleMessage);
    return () => window.removeEventListener("message", handleMessage);
  }, [captchaURL, onError, onOff, onVerify]);
  if (!captchaURL || captchaStatus === "off") return null;
  const isCaptchaVisible = height > 4 && captchaStatus !== "error";
  return (
    <Stack fullWidth minZero data-element-id="cloud-login-captcha">
      {isCaptchaVisible ? (
        <Paragraph role="status" mb="2" scale="sm" tone="body">
          <Trans id="-_yPwB" /* Complete the check below to continue. */ />
        </Paragraph>
      ) : null}
      <Box
        as="iframe"
        ref={iframeRef}
        src={captchaURL.href}
        title={_({
          id: "yHrk88" /* Verification */,
        })}
        layout="block"
        fullWidth
        borderWidth="0"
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
          <Trans id="cPEOrV" /* Verification could not load. Please refresh this page. */ />
        </ErrorMessage>
      ) : null}
    </Stack>
  );
}
