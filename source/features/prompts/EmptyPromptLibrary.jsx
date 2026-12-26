import { EmptyLibraryHighlights } from "../../shared/ui/EmptyLibraryHighlights.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { promptLibraryEmptyActions } from "./promptLibraryExamples.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { EmptyStateHeading } from "../../shared/ui/text/EmptyStateHeading.jsx";
import { CreateNewPromptSection, NoPromptsYetSection } from "./EmptyPromptLibraryElements.jsx";

export function EmptyPromptLibrary({ canAddNew, onAddClick, canBrowse, onBrowseClick }) {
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
