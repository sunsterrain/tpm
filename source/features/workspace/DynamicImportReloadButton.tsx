import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import type { StackProps } from "../../shared/ui/Stack.tsx";

function ImportFailureMessage(props: StackProps) {
  return (
    <Stack
      layout="column"
      align="center"
      justify="center"
      gap="2"
      padding="8"
      textAlign="center"
      textSize="sm"
      tone="grayMuted"
      {...props}
    />
  );
}

function DynamicImportLoading(props: StackProps) {
  return (
    <Stack layout="row" align="center" justify="center" padding="8" tone="grayFaint" {...props} />
  );
}

export function DynamicImportReloadButton({
  error,
  pastDelay,
}: {
  error?: Error | null;
  pastDelay?: boolean;
}) {
  if (error) {
    return (
      <ImportFailureMessage>
        <Trans id="fWsBTs" /* Something went wrong. Please try again. */ />
        <LinkButton
          data-element-id="dynamic-import-reload-button"
          type="button"
          onClick={() => window.location.reload()}
          weight="medium"
        >
          <Trans id="HpK_8d" /* Reload */ />
        </LinkButton>
      </ImportFailureMessage>
    );
  }
  if (pastDelay) {
    return (
      <DynamicImportLoading>
        <LoadingSpinner />
      </DynamicImportLoading>
    );
  }
  return null;
}
