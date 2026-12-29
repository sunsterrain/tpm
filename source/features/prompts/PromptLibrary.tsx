import type { Prompt } from "../../shared/types";
import type { ReactNode } from "react";
import { PromptCard } from "./PromptCard.tsx";
import { PromptSearchInput } from "./PromptSearchInput.tsx";
import { PromptStoreDialog } from "./PromptStoreDialog.tsx";
import { filterPrompts, sortPrompts } from "./promptList.ts";
import { PromptLibraryHeader } from "./PromptLibraryHeader.tsx";

import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.tsx";

import { EmptyPromptLibrary } from "./EmptyPromptLibrary.tsx";
import { PromptEditor } from "./PromptEditor.tsx";
import { Trans } from "@lingui/react";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { NothingFoundForCard, WarningTriangleIconRow } from "./PromptLibraryElements.tsx";
import type { I18n } from "@lingui/core";
import type { Dispatch, SetStateAction } from "react";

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
    <ContainerBox overflow="yAuto" h="screen">
      {promptItem || isPromptEditorOpen ? null : (
        <Stack padding="6" space="4" spaceSm="6">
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
            <WarningTriangleIconRow>
              <WarningTriangleIcon size="5" />
              <Trans id="m1DS6L" /* Please login to see all available prompts */ />
            </WarningTriangleIconRow>
          )}
          {showPrompts ? (
            allPrompts.length === 0 ? (
              <CenteredRow h="70vh">
                <EmptyPromptLibrary
                  canAddNew={true}
                  onAddClick={() => setIsPromptEditorOpen(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => openPromptStore(true)}
                />
              </CenteredRow>
            ) : filterPrompts(taggedPrompts, searchText).length === 0 ? (
              <NothingFoundForCard>
                <Trans
                  id="dk-V_P"
                  /* Nothing found for "{0}" */ values={{
                    0: searchText || selectedTags.map((selectedTag) => selectedTag.name).join(", "),
                  }}
                />
              </NothingFoundForCard>
            ) : null
          ) : null}
          {promptItem ? null : (
            <Stack
              layout="grid"
              gap="4"
              columns="1"
              columnsAt1000={promptListLayout === "list" ? undefined : "3"}
              columnsAt640={promptListLayout === "list" ? undefined : "2"}
              columnsAt1400={promptListLayout === "list" ? undefined : "4"}
              className="auto-rows-fr"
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
            </Stack>
          )}
        </Stack>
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
            toast.success(
              CoreI18n._({
                id: "tywOcg" /* Added to your prompt library */,
              }),
            );
          }}
        />
      ) : null}
    </ContainerBox>
  );
}
