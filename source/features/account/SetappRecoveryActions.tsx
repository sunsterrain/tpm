import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { Trans } from "@lingui/react";
import { Button, type ButtonProps } from "../../shared/ui/Button.tsx";

function SetappContinueWithoutModelsButton(props: ButtonProps) {
  return (
    <Button
      className="rounded-md font-medium inline-flex items-center gap-2 focus:outline-none focus:ring-2 focus:ring-offset-2 text-base px-4 py-2 border border-transparent bg-gray-50 shadow-sm focus:ring-blue-500 disabled:text-gray-500 text-gray-800 hover:bg-gray-100 disabled:bg-gray-300"
      {...props}
    />
  );
}

export function SetappRecoveryActions() {
  return (
    <div className="flex items-center justify-center gap-2 flex-wrap">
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
        className="gap-2"
        scale="base"
      >
        <span>
          <Trans id="Try Reload App" />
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
          <Trans id="→ Use TypingMind without free Setapp models" />
        </span>
      </SetappContinueWithoutModelsButton>
    </div>
  );
}
