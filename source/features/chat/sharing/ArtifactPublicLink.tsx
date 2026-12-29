import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";

import { Trans } from "@lingui/react";

import { ThemedButton } from "../../../shared/ui/ThemedButton.tsx";
import { CopyIcon } from "../../../shared/icons/CopyIcon.tsx";

import { LinkButton } from "../../../shared/ui/LinkButton.tsx";
import type { MouseEvent, MouseEventHandler } from "react";

interface ArtifactPublicLinkProps {
  isCopied: boolean;
  copyShareURL: (event: MouseEvent<any>) => void;
  shareURL: string;
  showManageSharedLinks: boolean;
  openManageSharedLinks: MouseEventHandler<HTMLButtonElement>;
}

export function ArtifactPublicLink({
  isCopied,
  copyShareURL,
  shareURL,
  showManageSharedLinks,
  openManageSharedLinks,
}: ArtifactPublicLinkProps) {
  return (
    <div className="space-y-4">
      <div>
        <div className="flex justify-between items-center mb-1.5">
          <label className="text-sm font-medium">
            <Trans id="Public link" />
          </label>
          {isCopied ? (
            <span className="text-xs text-green-600 dark:text-green-400">
              <Trans id="Copied" />
            </span>
          ) : null}
        </div>
        <div className="flex gap-2">
          <ShareArtifactLink
            data-element-id="share-artifact-link-input"
            onClick={copyShareURL}
            value={shareURL}
            readOnly={true}
          />
          <ThemedButton
            icon={<CopyIcon className="w-4 h-4" width="16px" height="16px" />}
            data-element-id="share-artifact-copy-button"
            className="shrink-0 h-10"
            onClick={copyShareURL}
          >
            <Trans id="Copy" />
          </ThemedButton>
        </div>
      </div>
      {showManageSharedLinks ? (
        <p className="text-sm text-gray-500 dark:text-gray-400">
          <Trans
            id="Remove this share later in <0>Manage Shared Links</0>."
            components={{
              0: (
                <LinkButton
                  data-element-id="share-artifact-manage-shared-links-button"
                  type="button"
                  onClick={openManageSharedLinks}
                  className="font-semibold"
                />
              ),
            }}
          />
        </p>
      ) : null}
    </div>
  );
}

function ShareArtifactLink(props: FieldProps) {
  return (
    <Field
      className="border border-gray-300 dark:border-zinc-600 px-3 py-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl text-sm flex-1 dark:bg-zinc-800 min-w-0 shadow-sm cursor-pointer"
      layout="none"
      {...props}
    />
  );
}
