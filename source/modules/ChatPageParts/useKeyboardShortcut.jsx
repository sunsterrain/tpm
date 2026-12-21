import * as React from "react";
import { keyCodeToKey } from "../ChatPage.jsx";
import { captureException } from "@sentry/browser";
export function useKeyboardShortcut(
  e,
  t,
  { enabled = !0, preventDefault = !0, enableOnFormTags = !1 } = {},
) {
  let i = React.useRef(t);
  React.useEffect(() => {
    i.current = t;
  }, [t]);
  React.useEffect(() => {
    if (!enabled || !i.current) return;
    let t = (t) => {
      try {
        let s,
          r = e.toLowerCase().replace(/\s+/g, "").split("+"),
          l = keyCodeToKey[t.keyCode]
            ? keyCodeToKey[t.keyCode]
            : t.key?.toLowerCase();
        if (t.altKey && l && (l.length > 1 || !/^[a-z0-9]$/.test(l))) {
          s = t.code;
          l = s?.toLowerCase().replace("key", "") || l;
        }
        if (!l) return;
        let o = r[r.length - 1],
          d = r.includes("ctrl") || r.includes("mod"),
          c = r.includes("alt") || r.includes("option"),
          u = r.includes("shift"),
          m = r.includes("cmd") || r.includes("meta") || r.includes("mod");
        if (
          (!(d || m) || t.ctrlKey || t.metaKey) &&
          (!c || t.altKey) &&
          (!u || t.shiftKey) &&
          l === o &&
          (enableOnFormTags ||
            !["INPUT", "TEXTAREA"].includes(t.target.tagName))
        ) {
          preventDefault && t.preventDefault();
          i.current(t);
        }
      } catch (error) {
        console.error(error, t);
        captureException(error);
      }
    };
    window.addEventListener("keydown", t);
    return () => {
      window.removeEventListener("keydown", t);
    };
  }, [e, enabled, preventDefault, enableOnFormTags]);
}
