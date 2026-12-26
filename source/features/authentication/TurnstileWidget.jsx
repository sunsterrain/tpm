import { useEffect, useRef, useState } from "react";
import SharedEnvironment from "../../services/api/SharedEnvironment.ts";
import { Trans } from "@lingui/react";
import * as NextScript from "next/script";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ErrorMessage } from "../../shared/ui/ErrorMessage.jsx";

export function TurnstileWidget({ setCfToken, refreshKey = 0 }) {
  const divRef = useRef(null);
  const [isScriptLoaded, setIsScriptLoaded] = useState(false);
  const [errorKind, setErrorKind] = useState("");
  const [widgetSize, setWidgetSize] = useState(null);
  useEffect(() => {
    const container = divRef.current;
    if (!container) return;
    const resizeObserver = new ResizeObserver(([entry]) => {
      setWidgetSize(entry.contentRect.width < 300 ? "compact" : "flexible");
    });
    resizeObserver.observe(container);
    return () => resizeObserver.disconnect();
  }, []);
  useEffect(() => {
    setCfToken("");
    if (
      !isScriptLoaded ||
      !widgetSize ||
      !SharedEnvironment.sharedEnv.NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ||
      !divRef.current
    )
      return;
    const turnstile = window.turnstile;
    if (!turnstile) {
      setErrorKind("load");
      return;
    }
    setErrorKind("");
    const widgetID = turnstile.render(divRef.current, {
      sitekey: SharedEnvironment.sharedEnv.NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
      action: "newsletter",
      size: widgetSize,
      callback: (token) => {
        setErrorKind("");
        setCfToken(token);
      },
      "expired-callback": () => {
        setCfToken("");
        turnstile.reset(widgetID);
      },
      "timeout-callback": () => {
        setCfToken("");
        turnstile.reset(widgetID);
      },
      "error-callback": () => {
        setCfToken("");
        setErrorKind("failed");
      },
    });
    return () => turnstile.remove(widgetID);
  }, [setCfToken, isScriptLoaded, refreshKey, widgetSize]);
  return SharedEnvironment.sharedEnv.NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ? (
    <Stack fullWidth minZero>
      <NextScript.default
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setIsScriptLoaded(true)}
        onReady={() => setIsScriptLoaded(true)}
        onError={() => {
          setCfToken("");
          setErrorKind("load");
        }}
      />
      <div ref={divRef} />
      {errorKind ? (
        <ErrorMessage role="alert" mt="2">
          {errorKind === "load" ? (
            <Trans id="cPEOrV" /* Verification could not load. Please refresh this page. */ />
          ) : (
            <Trans id="22Z-iM" /* Verification failed. Please retry or refresh this page. */ />
          )}
        </ErrorMessage>
      ) : null}
    </Stack>
  ) : (
    <ErrorMessage role="alert">
      <Trans id="jzSaYE" /* Verification is temporarily unavailable. Please try again later. */ />
    </ErrorMessage>
  );
}
