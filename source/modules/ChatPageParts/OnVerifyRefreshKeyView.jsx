import * as React from "react";
import { NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import * as NextScript from "next/script";
import { Stack } from "../components/ui/Stack.jsx";
import { Text } from "../components/ui/Text.jsx";
export function OnVerifyRefreshKeyView({ onVerify, refreshKey = 0 }) {
  let divRef = React.useRef(null),
    [state, setState] = React.useState(!1),
    [text, setText] = React.useState(""),
    [state2, setState2] = React.useState(null);
  return (React.useEffect(() => {
    let current = divRef.current;
    if (!current) return;
    let resizeObserver = new ResizeObserver(([value]) => {
      setState2(value.contentRect.width < 300 ? "compact" : "flexible");
    });
    resizeObserver.observe(current);
    return () => resizeObserver.disconnect();
  }, []),
  React.useEffect(() => {
    onVerify("");
    if (
      !state ||
      !state2 ||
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
      size: state2,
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
  }, [onVerify, state, refreshKey, state2]),
  NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY) ? (
    <Stack fullWidth minZero>
      <NextScript.default
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => setState(!0)}
        onReady={() => setState(!0)}
        onError={() => {
          onVerify("");
          setText("load");
        }}
      />
      <div ref={divRef} />
      {text ? (
        <Text as="p" role="alert" tone="error" scale="sm" className="mt-2">
          {"load" === text ? <Trans id="cPEOrV" /> : <Trans id="22Z-iM" />}
        </Text>
      ) : null}
    </Stack>
  ) : (
    <Text as="p" role="alert" tone="error" scale="sm">
      <Trans id="jzSaYE" />
    </Text>
  );
}
