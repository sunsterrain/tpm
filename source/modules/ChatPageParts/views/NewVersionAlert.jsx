import { useState } from "react";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";
export function NewVersionAlert({ children }) {
  const [isDisabled, setIsDisabled] = useState(false);
  return (
    <div
      data-element-id="new-version-alert"
      className="flex items-center gap-3 rounded-xl bg-blue-50 p-2.5 ring-1 ring-inset ring-blue-100 dark:bg-blue-500/10 dark:ring-blue-400/20"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-blue-600 text-white">
        <RefreshIcon className="h-4 w-4" aria-hidden="true" />
      </span>
      <Stack minZero grow>
        <Paragraph scale="sm" weight="semibold" tone="strong">
          <Trans id="XXMPw3" /* New update available! */ />
        </Paragraph>
        {children}
      </Stack>
      <ThemedButton
        data-element-id="new-version-reload-button"
        disabled={isDisabled}
        onClick={() => {
          setIsDisabled(true);
          setTimeout(() => {
            window.location.reload();
          }, 100);
        }}
        className="!h-8 shrink-0 !rounded-lg !px-3 !text-xs"
      >
        {isDisabled ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="9OQ7v2" /* Update Now */ />
      </ThemedButton>
    </div>
  );
}
