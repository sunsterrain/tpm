import { Trans } from "@lingui/react";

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
    <div className="flex flex-col gap-10 sm:gap-4">
      <div className="flex flex-col items-start justify-between gap-4 sm:gap-2 sm:flex-row">
        <div className="space-y-2 w-full">
          <h2 className="text-3xl font-bold">
            <Trans id="Prompt Library" />
          </h2>
          <p className="text-gray-500 text-sm">
            <Trans id="Prompts are message templates that you can quickly fill in to use in chat, work with AI agents, or build your workflow." />
          </p>
        </div>
        {showPrompts && allPrompts.length !== 0 ? (
          <div className="block w-full sm:hidden sm:w-0">{searchInput}</div>
        ) : null}
        <div className="flex items-end justify-end gap-2 w-full sm:w-fit">
          <ThemedButton
            data-element-id="add-prompt-button"
            onClick={() => setIsPromptEditorOpen(true)}
            className="w-full whitespace-nowrap sm:w-fit"
          >
            <span>
              <Trans id="Add prompt" />
            </span>
          </ThemedButton>
          {canUseCommunityPrompts ? (
            <ThemedButton
              data-element-id="prompt-library-browse-button"
              onClick={() => openPromptStore(true)}
              className="w-full whitespace-nowrap sm:w-fit"
              theme="slate"
            >
              <Trans id="Browse prompts" />
            </ThemedButton>
          ) : null}
        </div>
      </div>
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
    </div>
  );
}
