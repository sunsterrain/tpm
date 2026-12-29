import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { promptLibraryEmptyActions } from "./promptLibraryExamples.tsx";
import { Trans } from "@lingui/react";

import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.tsx";

import type { MouseEvent } from "react";

interface EmptyPromptLibraryProps {
  canAddNew: boolean;
  onAddClick: (event: MouseEvent<any>) => void;
  canBrowse: boolean | undefined;
  onBrowseClick: (event: MouseEvent<any>) => void;
}

export function EmptyPromptLibrary({
  canAddNew,
  onAddClick,
  canBrowse,
  onBrowseClick,
}: EmptyPromptLibraryProps) {
  return (
    <div className="w-full max-w-md mx-auto px-4">
      <div className="text-center mb-6">
        <EmptyStateHeading>
          <Trans id="No prompts yet" />
        </EmptyStateHeading>
        <p className="text-gray-500 dark:text-gray-400 text-sm">
          <Trans id="Save your frequently used prompts for quick access and reuse" />
        </p>
      </div>
      {canAddNew || canBrowse ? (
        <div className="hidden sm:flex justify-center gap-2 mb-6">
          {canAddNew ? (
            <ThemedButton data-element-id="prompt-library-empty-create-button" onClick={onAddClick}>
              <Trans id="Create new prompt" />
            </ThemedButton>
          ) : null}
          {canBrowse ? (
            <ThemedButton
              data-element-id="prompt-library-empty-browse-button"
              onClick={onBrowseClick}
              theme="slate"
            >
              <Trans id="Browse prompts" />
            </ThemedButton>
          ) : null}
        </div>
      ) : null}
      <EmptyLibraryHighlights highlights={promptLibraryEmptyActions} />
    </div>
  );
}
