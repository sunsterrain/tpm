import { type FieldProps, Field } from "../../../shared/ui/Field.tsx";
import { TextAreaField } from "../../../shared/ui/TextAreaField.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";

import { ShareFieldLabel } from "../ui/ShareFieldLabel.tsx";

import type { Dispatch, SetStateAction } from "react";

interface ArtifactDetailsFieldsProps {
  title: string;
  setTitle: Dispatch<SetStateAction<string>>;
  description: string;
  setDescription: Dispatch<SetStateAction<string>>;
  disabled: boolean;
}

/** The name and description shown with a shared artifact. */
export function ArtifactDetailsFields({
  title,
  setTitle,
  description,
  setDescription,
  disabled,
}: ArtifactDetailsFieldsProps) {
  return (
    <div className="space-y-3">
      <div>
        <ShareFieldLabel>
          <Trans id="Name" />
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
          <Trans id="Description" />
        </ShareFieldLabel>
        <ShareArtifactDescriptionText
          data-element-id="share-artifact-description-textarea"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={500}
          rows={3}
          disabled={disabled}
          placeholder={CoreI18n._("Optional. Shown on the public page.")}
        />
      </div>
    </div>
  );
}

function ShareArtifactNameInput(props: FieldProps) {
  return (
    <Field
      layout="none"
      className="border border-gray-300 dark:border-zinc-600 px-3 py-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl w-full text-sm dark:bg-zinc-800 shadow-sm"
      {...props}
    />
  );
}

function ShareArtifactDescriptionText(props: FieldProps) {
  return (
    <TextAreaField
      className="border border-gray-300 dark:border-zinc-600 px-3 py-2 focus:ring-blue-500 focus:border-blue-500 rounded-xl w-full text-sm dark:bg-zinc-800 shadow-sm resize-y"
      layout="none"
      {...props}
    />
  );
}
