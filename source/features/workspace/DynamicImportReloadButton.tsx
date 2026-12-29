import type { ComponentProps } from "react";
import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.tsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.tsx";

function ImportFailureMessage(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-2 p-8 text-center text-sm text-gray-500 dark:text-gray-400"
      {...props}
    />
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
        <Trans id="Something went wrong. Please try again." />
        <LinkButton
          data-element-id="dynamic-import-reload-button"
          type="button"
          onClick={() => window.location.reload()}
          className="font-medium"
        >
          <Trans id="Reload" />
        </LinkButton>
      </ImportFailureMessage>
    );
  }
  if (pastDelay) {
    return (
      <div className="flex items-center justify-center p-8 text-gray-400">
        <LoadingSpinner />
      </div>
    );
  }
  return null;
}
