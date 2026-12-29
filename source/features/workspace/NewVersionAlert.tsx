import { useState } from "react";
import { RefreshIcon } from "../../shared/icons/RefreshIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { Trans } from "@lingui/react";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { RoundedIconSlot } from "../../shared/ui/text/RoundedIconSlot.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";
import type { ReactNode } from "react";

function NewVersionAlertSection(props: StackProps) {
  return (
    <Stack
      fill="blue"
      layout="row"
      align="center"
      gap="3"
      padding="2.5"
      rounded="xl"
      className="ring-1 ring-inset ring-blue-100 dark:ring-blue-400/20"
      {...props}
    />
  );
}

export function NewVersionAlert({ children }: { children?: ReactNode }) {
  const [isReloading, setIsReloading] = useState(false);
  return (
    <NewVersionAlertSection data-element-id="new-version-alert">
      <RoundedIconSlot tone="white" fill="accent">
        <RefreshIcon size="4" aria-hidden="true" />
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
