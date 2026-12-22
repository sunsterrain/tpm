import { Stack } from "../../components/ui/Stack.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { Trans } from "@lingui/react";
export function SetappReloadButton() {
  return (
    <Stack layout="row" align="center" justify="center" gap="2" wrapItems>
      <Button
        data-element-id="setapp-reload-button"
        onClick={(event) => {
          event.currentTarget.disabled = true;
          setTimeout(() => {
            window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
              "SETAPP_FORCE_RELOAD",
            );
            setTimeout(() => {
              window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                "SETAPP_REFRESH_TOKEN_FAILED",
              );
            }, 3e3);
          }, 100);
        }}
        type="submit"
        variant="primary"
        rounded="md"
        weight="medium"
        layout="inlineRow"
        gap="2"
        focusRing
        scale="base"
        padding="md"
      >
        <span>
          <Trans id="SkV4Zk" />
        </span>
      </Button>
      <Button
        data-element-id="setapp-continue-without-models-button"
        onClick={(event) => {
          event.currentTarget.disabled = true;
          setTimeout(() => {
            let uRL = new URL(window.location.href);
            uRL.searchParams.set("fallbackAnonymous", "1");
            window.location.href = uRL.toString();
          }, 100);
        }}
        type="submit"
        rounded="md"
        weight="medium"
        layout="inlineRow"
        gap="2"
        focusRing
        scale="base"
        padding="md"
        border
        className="border-transparent shadow-sm text-gray-800 bg-gray-50 hover:bg-gray-100 focus:ring-blue-500 disabled:bg-gray-300 disabled:text-gray-500"
      >
        <span>
          <Trans id="2DF-3B" />
        </span>
      </Button>
    </Stack>
  );
}
