import { Column } from "../../shared/ui/Column.jsx";
import { PromptLibraryColumn, PhoneFilterPanel, AddPromptRow } from "./PromptLibraryElements.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { Heading } from "../../shared/ui/Heading.jsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.jsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.jsx";
import { PromptLibraryToolbar } from "./PromptLibraryToolbar.jsx";

export function PromptLibraryHeader({
  showPrompts,
  allPrompts,
  renderSearchInput,
  setIsPromptEditorOpen,
  canUseCommunityPrompts,
  openPromptStore,
  searchText,
  tagSuggestions,
  setItems,
  selectedTags,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
}) {
  return (
    <Column gap="10" gapSm="4">
      <PromptLibraryColumn>
        <Stack space="2" fullWidth>
          <Heading scale="xl3" weight="bold">
            <Trans id="MqJtNb" /* Prompt Library */ />
          </Heading>
          <Paragraph tone="captionGray" scale="sm">
            <Trans
              id="o0VDVK" /* Prompts are message templates that you can quickly fill in to use in chat, work with AI ag... */
            />
          </Paragraph>
        </Stack>
        {showPrompts && allPrompts.length !== 0 ? (
          <PhoneFilterPanel>{renderSearchInput()}</PhoneFilterPanel>
        ) : null}
        <AddPromptRow>
          <ThemedButton
            data-element-id="add-prompt-button"
            onClick={() => setIsPromptEditorOpen(true)}
            fullWidth
            nowrap
            className="sm:w-fit"
          >
            <span>
              <Trans id="OawP82" /* Add prompt */ />
            </span>
          </ThemedButton>
          {canUseCommunityPrompts ? (
            <ThemedButton
              data-element-id="prompt-library-browse-button"
              onClick={() => openPromptStore(true)}
              fullWidth
              nowrap
              className="sm:w-fit"
              theme="slate"
            >
              <Trans id="YYt3fR" /* Browse prompts */ />
            </ThemedButton>
          ) : null}
        </AddPromptRow>
      </PromptLibraryColumn>
      {showPrompts && allPrompts.length !== 0 ? (
        <PromptLibraryToolbar
          renderSearchInput={renderSearchInput}
          searchText={searchText}
          tagSuggestions={tagSuggestions}
          setItems={setItems}
          selectedTags={selectedTags}
          promptLibrarySortBy={promptLibrarySortBy}
          setPromptLibrarySortBy={setPromptLibrarySortBy}
          setPromptListLayout={setPromptListLayout}
          promptListLayout={promptListLayout}
        />
      ) : null}
    </Column>
  );
}
