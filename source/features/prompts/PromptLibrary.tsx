import type { ComponentProps, ReactNode, Dispatch, SetStateAction } from "react";

import type { Prompt } from "../../shared/types";
import { PromptCard } from "./PromptCard.tsx";
import { PromptSearchInput } from "./PromptSearchInput.tsx";
import { PromptStoreDialog } from "./PromptStoreDialog.tsx";
import { filterPrompts, sortPrompts } from "./promptList.ts";
import { PromptLibraryHeader } from "./PromptLibraryHeader.tsx";

import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";

import { EmptyPromptLibrary } from "./EmptyPromptLibrary.tsx";
import { PromptEditor } from "./PromptEditor.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n, type I18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";

interface PromptLibraryProps {
  promptItem: Prompt | null;
  isPromptEditorOpen: boolean;
  showPrompts: boolean;
  allPrompts: any[];
  setSearchText: Dispatch<SetStateAction<string>>;
  setIsPromptEditorOpen: Dispatch<SetStateAction<boolean>>;
  canUseCommunityPrompts: boolean | undefined;
  openPromptStore: Dispatch<SetStateAction<boolean>>;
  searchText: string;
  tagSuggestions: any[];
  setSelectedTags: (value: ((previousTags: string[]) => any[]) | string[]) => void;
  selectedTags: any[];
  promptLibrarySortBy: string | number | string[];
  setPromptLibrarySortBy: (
    nextStateOrUpdater: string | ((previousState: string) => string),
  ) => void;
  setPromptListLayout: (nextStateOrUpdater: string) => void;
  promptListLayout: string;
  hasSystemPromptsForOnlyMembers: boolean;
  user: Record<string, any> | null | undefined;
  taggedPrompts: any[];
  setPromptItem: (prompt: Prompt | null) => void;
  i18n: I18n;
  toggleFavorite: (value: string) => void;
  duplicatePrompt: (promptToCopy: { title: ReactNode }) => void;
  deletePrompt: (prompt: Prompt) => void;
  applyPrompt: (prompt: Prompt) => void;
  setUserPrompts: (next: any) => Promise<void>;
  scheduleSync: () => void;
  userPrompts: any[] | null;
  isPromptStoreDialogOpen: boolean;
  localePromptStore: any[];
}

interface LocalInput {
  title: ReactNode;
  description: string | null | undefined;
  prompt: string;
  tags: any;
  favoritedAt: any;
}

export function PromptLibrary({
  promptItem,
  isPromptEditorOpen,
  showPrompts,
  allPrompts,
  setSearchText,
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
  hasSystemPromptsForOnlyMembers,
  user,
  taggedPrompts,
  setPromptItem,
  i18n,
  toggleFavorite,
  duplicatePrompt,
  deletePrompt,
  applyPrompt,
  setUserPrompts,
  scheduleSync,
  userPrompts,
  isPromptStoreDialogOpen,
  localePromptStore,
}: PromptLibraryProps) {
  return (
    <div className="@container overflow-y-auto h-screen">
      {promptItem || isPromptEditorOpen ? null : (
        <div className="p-6 space-y-4 sm:space-y-6">
          <PromptLibraryHeader
            showPrompts={showPrompts}
            allPrompts={allPrompts}
            searchInput={
              <PromptSearchInput searchText={searchText} setSearchText={setSearchText} />
            }
            setIsPromptEditorOpen={setIsPromptEditorOpen}
            canUseCommunityPrompts={canUseCommunityPrompts}
            openPromptStore={openPromptStore}
            searchText={searchText}
            tagSuggestions={tagSuggestions}
            setSelectedTags={setSelectedTags}
            selectedTags={selectedTags}
            promptLibrarySortBy={promptLibrarySortBy}
            setPromptLibrarySortBy={setPromptLibrarySortBy}
            setPromptListLayout={setPromptListLayout}
            promptListLayout={promptListLayout}
          />
          {hasSystemPromptsForOnlyMembers && !user && (
            <div className="flex items-center justify-center gap-2 text-red-500 rounded-lg p-4 bg-red-500/10 w-full">
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans id="Please login to see all available prompts" />
            </div>
          )}
          {showPrompts ? (
            allPrompts.length === 0 ? (
              <div className="flex items-center justify-center h-[70vh]">
                <EmptyPromptLibrary
                  canAddNew={true}
                  onAddClick={() => setIsPromptEditorOpen(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => openPromptStore(true)}
                />
              </div>
            ) : filterPrompts(taggedPrompts, searchText).length === 0 ? (
              <NothingFoundForCard>
                <Trans
                  id={'Nothing found for "{0}"'}
                  values={{
                    0: searchText || selectedTags.map((selectedTag) => selectedTag.name).join(", "),
                  }}
                />
              </NothingFoundForCard>
            ) : null
          ) : null}
          {promptItem ? null : (
            <div
              className={`grid gap-4 grid-cols-1 auto-rows-fr ${promptListLayout === "list" ? "" : "@[1000px]:grid-cols-3"} ${promptListLayout === "list" ? "" : "@[640px]:grid-cols-2"} ${promptListLayout === "list" ? "" : "@[1400px]:grid-cols-4"}`}
            >
              {filterPrompts(sortPrompts(taggedPrompts, promptLibrarySortBy), searchText)
                .filter((item) => item?.prompt)
                .map((prompt) => (
                  <PromptCard
                    prompt={prompt}
                    promptListLayout={promptListLayout}
                    i18n={i18n}
                    setSelectedTags={setSelectedTags}
                    toggleFavorite={toggleFavorite}
                    duplicatePrompt={duplicatePrompt}
                    editPrompt={setPromptItem}
                    deletePrompt={deletePrompt}
                    applyPrompt={applyPrompt}
                    key={prompt.id}
                  />
                ))}
            </div>
          )}
        </div>
      )}
      {promptItem || isPromptEditorOpen ? (
        <PromptEditor
          promptItem={promptItem}
          onUpdate={(event) => {
            setUserPrompts((previousPrompts: any) => {
              const previousPromptIndex = previousPrompts.findIndex(
                (previousPrompt: any) => previousPrompt.id === event.id,
              );
              if (previousPromptIndex === -1) return previousPrompts;
              const updatedPrompts = [...previousPrompts];
              updatedPrompts[previousPromptIndex] = event;
              return updatedPrompts;
            });
            setPromptItem(null);
            scheduleSync();
          }}
          isPromptEditorOpen={isPromptEditorOpen}
          setIsPromptEditorOpen={setIsPromptEditorOpen}
          onAdd={({ title, description, prompt, tags, favoritedAt }: LocalInput) => {
            setUserPrompts([
              {
                id: "pr-" + uuidv4(),
                title,
                description,
                prompt,
                tags,
                createdAt: new Date(),
                lastUsedAt: new Date(),
                syncedAt: null,
                favoritedAt,
              },
              ...userPrompts!,
            ]);
            setIsPromptEditorOpen(false);
            scheduleSync();
          }}
          onCancel={() => {
            setIsPromptEditorOpen(false);
            setPromptItem(null);
          }}
          tagSuggestions={tagSuggestions}
        />
      ) : null}
      {canUseCommunityPrompts ? (
        <PromptStoreDialog
          open={isPromptStoreDialogOpen}
          setOpen={openPromptStore}
          onSelected={(event) => {
            setUserPrompts([
              ...(userPrompts || []),
              ...event
                .map((item) => localePromptStore.find((storePrompt) => storePrompt.id === item))
                .filter(Boolean)
                .map((item) => ({
                  ...item,
                  id: "pr-" + uuidv4(),
                  lastUsedAt: new Date(),
                  syncedAt: null,
                  tags: item.tag
                    ? [
                        {
                          id: item.tag,
                          name: item.tag,
                        },
                      ]
                    : [],
                })),
            ]);
            scheduleSync();
            toast.success(CoreI18n._("Added to your prompt library"));
          }}
        />
      ) : null}
    </div>
  );
}

function NothingFoundForCard(props: ComponentProps<"div">) {
  return (
    <div
      className="text-gray-700 dark:text-gray-200 border-gray-300 dark:border-zinc-600 p-4 rounded-lg text-center border border-dashed"
      {...props}
    />
  );
}
