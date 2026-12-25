import { ThemedButton } from "../ui/ThemedButton.jsx";
import { promptLibraryEmptyActions } from "../Settings.jsx";
import { Trans } from "@lingui/react";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Text } from "../components/ui/Text.jsx";

import { Paragraph } from "../components/ui/Paragraph.jsx";
import { ResponsiveGrid } from "../components/ui/ResponsiveGrid.jsx";
import { EmptyStateHeading } from "../components/text/EmptyStateHeading.jsx";
import { EmptyStateSampleCard } from "../components/layout/EmptyStateSampleCard.jsx";
import {
  CreateNewPromptSection,
  NoPromptsYetSection,
} from "./PromptLibraryEmptyCreateButtonElements.jsx";
export function PromptLibraryEmptyCreateButton({
  canAddNew,
  onAddClick,
  canBrowse,
  onBrowseClick,
}) {
  return (
    <NoPromptsYetSection>
      <Stack textAlign="center" mb="6">
        <EmptyStateHeading>
          <Trans id="Mr4Pln" /* No prompts yet */ />
        </EmptyStateHeading>
        <Paragraph tone="grayMuted" scale="sm">
          <Trans
            id="WiOE_C" /* Save your frequently used prompts for quick access and reuse */
          />
        </Paragraph>
      </Stack>
      {canAddNew || canBrowse ? (
        <CreateNewPromptSection>
          {canAddNew ? (
            <ThemedButton
              data-element-id="prompt-library-empty-create-button"
              onClick={onAddClick}
            >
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
      <ResponsiveGrid
        columns={{
          base: 1,
          sm: 2,
        }}
        gap={2}
        mt="20"
      >
        {promptLibraryEmptyActions.map((promptLibraryEmptyAction, index) => (
          <EmptyStateSampleCard key={index}>
            <CenteredRow
              rounded="lg"
              shrinkNone
              className={`w-7 h-7 bg-gradient-to-br ${promptLibraryEmptyAction.gradient} `}
            >
              <promptLibraryEmptyAction.icon className="w-3.5 h-3.5 text-white" />
            </CenteredRow>
            <Text weight="medium" tone="grayBody" scale="sm">
              {promptLibraryEmptyAction.label}
            </Text>
          </EmptyStateSampleCard>
        ))}
      </ResponsiveGrid>
    </NoPromptsYetSection>
  );
}
