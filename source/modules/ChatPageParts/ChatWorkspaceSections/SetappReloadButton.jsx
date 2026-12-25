import { CenteredRow } from "../../components/ui/CenteredRow.jsx";
import { Button } from "../../components/ui/Button.jsx";
import { ActionButton } from "../../components/ui/ActionButton.jsx";
import { Trans } from "@lingui/react";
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
      <Button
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
        rounded="md"
        weight="medium"
        layout="inlineRow"
        gap="2"
        focusRing
        scale="base"
        padding="md"
        border
        line="transparent"
        fill="grayFaint"
        shadow="sm"
        focusRingColor="blue"
        disabledTone="gray"
        className="text-gray-800 hover:bg-gray-100 disabled:bg-gray-300"
      >
        <span>
          <Trans
            id="2DF-3B" /* → Use TypingMind without free Setapp models */
          />
        </span>
      </Button>
    </CenteredRow>
  );
}
