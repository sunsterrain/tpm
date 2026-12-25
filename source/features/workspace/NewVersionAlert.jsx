import { useState } from "react";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import { RoundedIconSlot } from "../../shared/ui/text/RoundedIconSlot.jsx";
import { NewVersionAlertSection } from "./NewVersionAlertSection.jsx";

export function NewVersionAlert({ children }) {
  const [isReloading, setIsReloading] = useState(false);
  return (
    <NewVersionAlertSection data-element-id="new-version-alert">
      <RoundedIconSlot tone="white" fill="accent">
        <RefreshIcon className="h-4 w-4" aria-hidden="true" />
      </RoundedIconSlot>
      <Stack minZero grow>
        <Paragraph scale="sm" weight="semibold" tone="strong">
          <Trans id="XXMPw3" /* New update available! */ />
        </Paragraph>
        {children}
      </Stack>
      <ThemedButton
        data-element-id="new-version-reload-button"
        disabled={isReloading}
        onClick={() => {
          setIsReloading(true);
          setTimeout(() => {
            window.location.reload();
          }, 100);
        }}
        text="xs"
        height="8"
        corners="lg"
        px="3"
        noShrink
      >
        {isReloading ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="9OQ7v2" /* Update Now */ />
      </ThemedButton>
    </NewVersionAlertSection>
  );
}
