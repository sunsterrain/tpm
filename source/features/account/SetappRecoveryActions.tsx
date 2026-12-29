import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Trans } from "@lingui/react";
import { Button } from "../../shared/ui/Button.tsx";
import type { ButtonProps } from "../../shared/ui/Button.tsx";

function SetappContinueWithoutModelsButton(props: ButtonProps) {
  return (
    <Button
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
      {...props}
    />
  );
}

export function SetappRecoveryActions() {
  return (
    <CenteredRow gap="2" wrapItems>
      <ActionButton
        data-element-id="setapp-reload-button"
        onClick={(event) => {
          event.currentTarget.disabled = true;
          setTimeout(() => {
            window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage("SETAPP_FORCE_RELOAD");
            setTimeout(() => {
              window.webkit?.messageHandlers?.TypingMindMacApp?.postMessage(
                "SETAPP_REFRESH_TOKEN_FAILED",
              );
            }, 3000);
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
            const parsedURL = new URL(window.location.href);
            parsedURL.searchParams.set("fallbackAnonymous", "1");
            window.location.href = parsedURL.toString();
          }, 100);
        }}
        type="submit"
      >
        <span>
          <Trans id="2DF-3B" /* → Use TypingMind without free Setapp models */ />
        </span>
      </SetappContinueWithoutModelsButton>
    </CenteredRow>
  );
}
