import { Trans } from "@lingui/react";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import { Box } from "../../../shared/ui/Box.tsx";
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
    <Box
      role="alert"
      data-element-id="share-artifact-error"
      tone="danger"
      textSize="sm"
      weight="medium"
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
            weight="semibold"
          >
            <Trans id="2Q43sq" /* Manage Shared Links */ />
          </LinkButton>
        </>
      ) : null}
    </Box>
  );
}
