import * as React from "react";
import { NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import * as NextScript from "next/script";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function OnVerifyRefreshKeyView({ onVerify, refreshKey = 0 }) {
  let divRef = React.useRef(null),
    [flag, setFlag] = React.useState(false),
    [text, setText] = React.useState(""),
    [state, setState] = React.useState(null);
  return (React.useEffect(() => {
    let current = divRef.current;
    if (!current) return;
    let resizeObserver = new ResizeObserver(([value]) => {
      setState(value.contentRect.width < 300 ? "compact" : "flexible");
    });
    resizeObserver.observe(current);
    return () => resizeObserver.disconnect();
  }, []),
  React.useEffect(() => {
    onVerify("");
    if (
      !flag ||
      !state ||
      !NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ||
      !divRef.current
    )
      return;
    let turnstile = window.turnstile;
    if (!turnstile) return void setText("load");
    setText("");
    let value = turnstile.render(divRef.current, {
      sitekey: NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
      action: "newsletter",
      size: state,
      callback: (value2) => {
        setText("");
        onVerify(value2);
      },
      "expired-callback": () => {
        onVerify("");
        turnstile.reset(value);
      },
      "timeout-callback": () => {
        onVerify("");
        turnstile.reset(value);
      },
      "error-callback": () => {
        onVerify("");
        setText("failed");
      },
    });
    return () => turnstile.remove(value);
  }, [onVerify, flag, refreshKey, state]),
  NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY) ? (
    <Stack fullWidth minZero>
      <NextScript.default
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setFlag(true)}
        onReady={() => setFlag(true)}
        onError={() => {
          onVerify("");
          setText("load");
        }}
      />
      <div ref={divRef} />
      {text ? (
        <Text as="p" role="alert" mt="2" scale="sm" tone="error">
          {text === "load" ? <Trans id="cPEOrV" /> : <Trans id="22Z-iM" />}
        </Text>
      ) : null}
    </Stack>
  ) : (
    <Text as="p" role="alert" scale="sm" tone="error">
      <Trans id="jzSaYE" />
    </Text>
  );
}
