import { Column } from "../../shared/ui/Column.tsx";
import { PromptLibraryColumn, PhoneFilterPanel, AddPromptRow } from "./PromptLibraryElements.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { Heading } from "../../shared/ui/Heading.tsx";
import { Trans } from "@lingui/react";
import { Paragraph } from "../../shared/ui/Paragraph.tsx";
import { ThemedButton } from "../../shared/ui/ThemedButton.tsx";
import { PromptLibraryToolbar } from "./PromptLibraryToolbar.tsx";
import type { Dispatch, ReactNode, SetStateAction } from "react";

interface PromptLibraryHeaderProps {
  showPrompts: boolean;
  allPrompts: any[];
  searchInput: ReactNode;
  setIsPromptEditorOpen: Dispatch<SetStateAction<boolean>>;
  canUseCommunityPrompts: boolean | undefined;
  openPromptStore: Dispatch<SetStateAction<boolean>>;
  searchText: string;
  tagSuggestions: any[];
  setSelectedTags: (value: (previousTags: string[]) => any[]) => void;
  selectedTags: any[];
  promptLibrarySortBy: string | number | string[];
  setPromptLibrarySortBy: (nextStateOrUpdater: string) => void;
  setPromptListLayout: (nextStateOrUpdater: string) => void;
  promptListLayout: string;
}

export function PromptLibraryHeader({
  showPrompts,
  allPrompts,
  searchInput,
  setIsPromptEditorOpen,
  canUseCommunityPrompts,
  openPromptStore,
  searchText,
  tagSuggestions,
  setSelectedTags,
  selectedTags,
  promptLibrarySortBy,
  setPromptLibrarySortBy,
  setPromptListLayout,
  promptListLayout,
}: PromptLibraryHeaderProps) {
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
          <PhoneFilterPanel>{searchInput}</PhoneFilterPanel>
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
          searchInput={searchInput}
          searchText={searchText}
          tagSuggestions={tagSuggestions}
          setSelectedTags={setSelectedTags}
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
