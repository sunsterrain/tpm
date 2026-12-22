import * as React from "react";
import { keyCodeToKey } from "../ChatPage.jsx";
import { captureException } from "@sentry/browser";
export function useKeyboardShortcut(
  text,
  value,
  { enabled = true, preventDefault = true, enableOnFormTags = false } = {},
) {
  let ref = React.useRef(value);
  React.useEffect(() => {
    ref.current = value;
  }, [value]);
  React.useEffect(() => {
    if (!enabled || !ref.current) return;
    let handleKeydown = (event) => {
      try {
        let text2,
          parts = text.toLowerCase().replace(/\s+/g, "").split("+"),
          list = keyCodeToKey[event.keyCode]
            ? keyCodeToKey[event.keyCode]
            : event.key?.toLowerCase();
        if (
          event.altKey &&
          list &&
          (list.length > 1 || !/^[a-z0-9]$/.test(list))
        ) {
          text2 = event.code;
          list = text2?.toLowerCase().replace("key", "") || list;
        }
        if (!list) return;
        let part = parts[parts.length - 1],
          value2 = parts.includes("ctrl") || parts.includes("mod"),
          value3 = parts.includes("alt") || parts.includes("option"),
          value4 = parts.includes("shift"),
          value5 =
            parts.includes("cmd") ||
            parts.includes("meta") ||
            parts.includes("mod");
        if (
          (!(value2 || value5) || event.ctrlKey || event.metaKey) &&
          (!value3 || event.altKey) &&
          (!value4 || event.shiftKey) &&
          list === part &&
          (enableOnFormTags ||
            !["INPUT", "TEXTAREA"].includes(event.target.tagName))
        ) {
          preventDefault && event.preventDefault();
          ref.current(event);
        }
      } catch (error) {
        console.error(error, event);
        captureException(error);
      }
    };
    window.addEventListener("keydown", handleKeydown);
    return () => {
      window.removeEventListener("keydown", handleKeydown);
    };
  }, [text, enabled, preventDefault, enableOnFormTags]);
}
