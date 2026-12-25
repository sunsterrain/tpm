import { useState } from "react";
import { RefreshIcon } from "../../ChatStorage.jsx";
import { Stack } from "../../components/ui/Stack.jsx";
import { Paragraph } from "../../components/ui/Paragraph.jsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../ui/ThemedButton.jsx";
import { LoadingSpinner } from "../../icons/LoadingSpinner.jsx";

import { RoundedIconSlot } from "../../components/text/RoundedIconSlot.jsx";
import { NewVersionAlertSection } from "./NewVersionAlertElements.jsx";
export function NewVersionAlert({ children }) {
  const [isDisabled, setIsDisabled] = useState(false);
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
        disabled={isDisabled}
        onClick={() => {
          setIsDisabled(true);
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
        {isDisabled ? <LoadingSpinner className="h-3.5 w-3.5" /> : null}
        <Trans id="9OQ7v2" /* Update Now */ />
      </ThemedButton>
    </NewVersionAlertSection>
  );
}
