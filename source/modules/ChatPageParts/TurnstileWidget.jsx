import { useEffect, useRef, useState } from "react";
import { NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import * as NextScript from "next/script";
import { Stack } from "../components/ui/Stack.jsx";
import { ErrorMessage } from "../components/ui/ErrorMessage.jsx";
export function TurnstileWidget({ onVerify, refreshKey = 0 }) {
  const divRef = useRef(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [text, setText] = useState("");
  const [state, setState] = useState(null);
  useEffect(() => {
    const current = divRef.current;
    if (!current) return;
    const resizeObserver = new ResizeObserver(([entry]) => {
      setState(entry.contentRect.width < 300 ? "compact" : "flexible");
    });
    resizeObserver.observe(current);
    return () => resizeObserver.disconnect();
  }, []);
  useEffect(() => {
    onVerify("");
    if (
      !isScriptLoaded ||
      !state ||
      !NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ||
      !divRef.current
    )
      return;
    const turnstile = window.turnstile;
    if (!turnstile) {
      setText("load");
      return;
    }
    setText("");
    const widgetID = turnstile.render(divRef.current, {
      sitekey: NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
      action: "newsletter",
      size: state,
      callback: (token) => {
        setText("");
        onVerify(token);
      },
      "expired-callback": () => {
        onVerify("");
        turnstile.reset(widgetID);
      },
      "timeout-callback": () => {
        onVerify("");
        turnstile.reset(widgetID);
      },
      "error-callback": () => {
        onVerify("");
        setText("failed");
      },
    });
    return () => turnstile.remove(widgetID);
  }, [onVerify, isScriptLoaded, refreshKey, state]);
  return NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ? (
    <Stack fullWidth minZero>
      <NextScript.default
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setIsScriptLoaded(true)}
        onReady={() => setIsScriptLoaded(true)}
        onError={() => {
          onVerify("");
          setText("load");
        }}
      />
      <div ref={divRef} />
      {text ? (
        <ErrorMessage role="alert" mt="2">
          {text === "load" ? (
            <Trans
              id="cPEOrV" /* Verification could not load. Please refresh this page. */
            />
          ) : (
            <Trans
              id="22Z-iM" /* Verification failed. Please retry or refresh this page. */
            />
          )}
        </ErrorMessage>
      ) : null}
    </Stack>
  ) : (
    <ErrorMessage role="alert">
      <Trans
        id="jzSaYE" /* Verification is temporarily unavailable. Please try again later. */
      />
    </ErrorMessage>
  );
}
