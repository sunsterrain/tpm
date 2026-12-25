import { Trans } from "@lingui/react";
import { LinkButton } from "../../shared/ui/LinkButton.jsx";
import { LoadingSpinner } from "../../shared/icons/LoadingSpinner.jsx";
import {
  DynamicImportLoading,
  ImportFailureMessage,
} from "./DynamicImportReloadButtonElements.jsx";

export function DynamicImportReloadButton({ error, pastDelay }) {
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
