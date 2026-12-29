import { useEffect, useRef } from "react";
import { keyCodeToKey } from "./keyCodeToKey.ts";
import { captureException } from "@sentry/browser";

export function useKeyboardShortcut(
  text: string,
  handler: (event: any) => void,
  {
    enabled = true,
    preventDefault = true,
    enableOnFormTags = false,
  }: { enabled?: boolean; preventDefault?: boolean; enableOnFormTags?: boolean } = {},
) {
  const handlerRef = useRef(handler);
  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);
  useEffect(() => {
    if (!enabled || !handlerRef.current) return;
    const handleKeydown = (event: any) => {
      try {
        let eventCode;
        const parts = text.toLowerCase().replace(/\s+/g, "").split("+");
        let pressedKey = keyCodeToKey[event.keyCode]
          ? keyCodeToKey[event.keyCode]
          : event.key?.toLowerCase();
        if (
          event.altKey &&
          pressedKey &&
          (pressedKey.length > 1 || !/^[a-z0-9]$/.test(pressedKey))
        ) {
          eventCode = event.code;
          pressedKey = eventCode?.toLowerCase().replace("key", "") || pressedKey;
        }
        if (!pressedKey) return;
        const mainKey = parts[parts.length - 1];
        const hasCtrl = parts.includes("ctrl") || parts.includes("mod");
        const hasAlt = parts.includes("alt") || parts.includes("option");
        const hasShift = parts.includes("shift");
        const hasCmd = parts.includes("cmd") || parts.includes("meta") || parts.includes("mod");
        if (
          (!(hasCtrl || hasCmd) || event.ctrlKey || event.metaKey) &&
          (!hasAlt || event.altKey) &&
          (!hasShift || event.shiftKey) &&
          pressedKey === mainKey &&
          (enableOnFormTags || !["INPUT", "TEXTAREA"].includes(event.target!.tagName))
        ) {
          if (preventDefault) {
            event.preventDefault();
          }
          handlerRef.current(event);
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
