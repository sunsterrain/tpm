import { Stack } from "../../components/ui/Stack.jsx";
import { Trans } from "@lingui/react";
import { PrimaryButtonLarge } from "../../components/common/PrimaryButtonLarge.jsx";
export function SetappReloadButton() {
  return (
    <Stack
      padding="4"
      textAlign="center"
      className="max-w-lg"
      mx="auto"
      space="2"
    >
      <Stack textSize="xs" className="text-gray-500" my="4">
        <Trans id="M1bUR8" />
      </Stack>
      <Stack layout="row" align="center" justify="center" gap="2" wrapItems>
        <PrimaryButtonLarge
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
        >
          <span>
            <Trans id="SkV4Zk" />
          </span>
        </PrimaryButtonLarge>
        <button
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
          className="inline-flex items-center px-4 py-2 border border-transparent text-base font-medium rounded-md shadow-sm text-gray-800 bg-gray-50 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 disabled:bg-gray-300 disabled:text-gray-500 gap-2"
        >
          <span>
            <Trans id="2DF-3B" />
          </span>
        </button>
      </Stack>
    </Stack>
  );
}
