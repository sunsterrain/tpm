import { CenteredRow } from "../../components/ui/CenteredRow.jsx";

import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { Trans } from "@lingui/react";
import { SetappContinueWithoutModelsButton } from "./SetappReloadButtonElements.jsx";
export function SetappReloadButton() {
  return (
    <CenteredRow gap="2" wrapItems>
      <ActionButton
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
        gap="2"
        scale="base"
      >
        <span>
          <Trans id="SkV4Zk" /* Try Reload App */ />
        </span>
      </ActionButton>
      <SetappContinueWithoutModelsButton
        data-element-id="setapp-continue-without-models-button"
        onClick={(event) => {
          event.currentTarget.disabled = true;
          setTimeout(() => {
            const uRL = new URL(window.location.href);
            uRL.searchParams.set("fallbackAnonymous", "1");
            window.location.href = uRL.toString();
          }, 100);
        }}
        type="submit"
      >
        <span>
          <Trans
            id="2DF-3B" /* → Use TypingMind without free Setapp models */
          />
        </span>
      </SetappContinueWithoutModelsButton>
    </CenteredRow>
  );
}
