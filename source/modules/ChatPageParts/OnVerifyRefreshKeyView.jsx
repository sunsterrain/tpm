import * as React from "react";
import { NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY } from "../ChatPage.jsx";
import { Trans } from "@lingui/react";
import * as NextScript from "next/script";
export function OnVerifyRefreshKeyView({ onVerify, refreshKey = 0 }) {
  let divRef = React.useRef(null),
    [a, n] = React.useState(!1),
    [i, r] = React.useState(""),
    [l, o] = React.useState(null);
  return (React.useEffect(() => {
    let e = divRef.current;
    if (!e) return;
    let t = new ResizeObserver(([e]) => {
      o(e.contentRect.width < 300 ? "compact" : "flexible");
    });
    t.observe(e);
    return () => t.disconnect();
  }, []),
  React.useEffect(() => {
    onVerify("");
    if (
      !a ||
      !l ||
      !NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY ||
      !divRef.current
    )
      return;
    let turnstile = window.turnstile;
    if (!turnstile) return void r("load");
    r("");
    let n = turnstile.render(divRef.current, {
      sitekey: NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY,
      action: "newsletter",
      size: l,
      callback: (t) => {
        r("");
        onVerify(t);
      },
      "expired-callback": () => {
        onVerify("");
        turnstile.reset(n);
      },
      "timeout-callback": () => {
        onVerify("");
        turnstile.reset(n);
      },
      "error-callback": () => {
        onVerify("");
        r("failed");
      },
    });
    return () => turnstile.remove(n);
  }, [onVerify, a, refreshKey, l]),
  NEXT_PUBLIC_NEWSLETTER_CLOUDFLARE_TURNSTILE_SITE_KEY) ? (
    <div className="w-full min-w-0">
      <NextScript.default
        src="https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit"
        onLoad={() => n(!0)}
        onReady={() => n(!0)}
        onError={() => {
          onVerify("");
          r("load");
        }}
      />
      <div ref={divRef} />
      {i ? (
        <p role="alert" className="mt-2 text-sm text-red-500">
          {"load" === i ? <Trans id="cPEOrV" /> : <Trans id="22Z-iM" />}
        </p>
      ) : null}
    </div>
  ) : (
    <p role="alert" className="text-sm text-red-500">
      <Trans id="jzSaYE" />
    </p>
  );
}
