import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { Stack } from "../../../shared/ui/Stack.jsx";

import { ShareFieldLabel } from "../ui/ShareFieldLabel.jsx";
import { ShareArtifactDescriptionText, ShareArtifactNameInput } from "./ShareArtifactElements.jsx";

/** The name and description shown with a shared artifact. */
export function ArtifactDetailsFields({ title, setTitle, description, setDescription, disabled }) {
  return (
    <Stack space="3">
      <div>
        <ShareFieldLabel>
          <Trans id="6YtxFj" /* Name */ />
        </ShareFieldLabel>
        <ShareArtifactNameInput
          data-element-id="share-artifact-name-input"
          type="text"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={120}
          disabled={disabled}
        />
      </div>
      <div>
        <ShareFieldLabel>
          <Trans id="Nu4oKW" /* Description */ />
        </ShareFieldLabel>
        <ShareArtifactDescriptionText
          data-element-id="share-artifact-description-textarea"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={500}
          rows={3}
          disabled={disabled}
          placeholder={CoreI18n._({
            id: "IsDQOH" /* Optional. Shown on the public page. */,
          })}
        />
      </div>
    </Stack>
  );
}
