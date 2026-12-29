import { Trans } from "@lingui/react";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";

import type { MouseEventHandler } from "react";

interface ArtifactShareErrorProps {
  errorMessage: string;
  isStorageLimitReached: boolean;
  showManageSharedLinks: boolean;
  openManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
}

/** Why sharing failed, with a link to free up storage when it is full. */
export function ArtifactShareError({
  errorMessage,
  isStorageLimitReached,
  showManageSharedLinks,
  openManageSharedLinks,
}: ArtifactShareErrorProps) {
  return (
    <div
      role="alert"
      data-element-id="share-artifact-error"
      className="text-red-600 dark:text-red-400 text-sm font-medium"
    >
      {errorMessage}
      {isStorageLimitReached && showManageSharedLinks ? (
        <>
          {" "}
          <LinkButton
            type="button"
            data-element-id="share-artifact-error-manage-shared-links-button"
            onClick={openManageSharedLinks}
            variant="linkSoft"
            className="font-semibold"
          >
            <Trans id="Manage Shared Links" />
          </LinkButton>
        </>
      ) : null}
    </div>
  );
}
