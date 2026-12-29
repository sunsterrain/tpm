import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { promptLibraryEmptyActions } from "./promptLibraryExamples.tsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.tsx";
import { CreateNewPromptSection, NoPromptsYetSection } from "./EmptyPromptLibraryElements.tsx";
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
    <NoPromptsYetSection>
      <Stack textAlign="center" mb="6">
        <EmptyStateHeading>
          <Trans id="Mr4Pln" /* No prompts yet */ />
        </EmptyStateHeading>
        <Paragraph tone="grayMuted" scale="sm">
          <Trans id="WiOE_C" /* Save your frequently used prompts for quick access and reuse */ />
        </Paragraph>
      </Stack>
      {canAddNew || canBrowse ? (
        <CreateNewPromptSection>
          {canAddNew ? (
            <ThemedButton data-element-id="prompt-library-empty-create-button" onClick={onAddClick}>
              <Trans id="fqLhAY" /* Create new prompt */ />
            </ThemedButton>
          ) : null}
          {canBrowse ? (
            <ThemedButton
              data-element-id="prompt-library-empty-browse-button"
              onClick={onBrowseClick}
              theme="slate"
            >
              <Trans id="YYt3fR" /* Browse prompts */ />
            </ThemedButton>
          ) : null}
        </CreateNewPromptSection>
      ) : null}
      <EmptyLibraryHighlights highlights={promptLibraryEmptyActions} />
    </NoPromptsYetSection>
  );
}
