import { PromptCard } from "./PromptCard.jsx";
import { PromptSearchInput } from "./PromptSearchInput.jsx";
import { PromptStoreDialog } from "./PromptStoreDialog.jsx";
import { filterPrompts, sortPrompts } from "./promptList.ts";
import { PromptLibraryHeader } from "./PromptLibraryHeader.jsx";

import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";

import { EmptyPromptLibrary } from "./EmptyPromptLibrary.jsx";
import { PromptEditor } from "./PromptEditor.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

import { NothingFoundForCard, WarningTriangleIconRow } from "./PromptLibraryElements.jsx";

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
}) {
  return (
    <ContainerBox className="h-screen overflow-y-auto">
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
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans id="m1DS6L" /* Please login to see all available prompts */ />
            </WarningTriangleIconRow>
          )}
          {showPrompts ? (
            allPrompts.length === 0 ? (
              <CenteredRow className="h-[70vh]">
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
              className={joinClassNames(
                "auto-rows-fr",
                promptListLayout === "list"
                  ? ""
                  : "@[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4",
              )}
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
            setUserPrompts((previousPrompts) => {
              const previousPromptIndex = previousPrompts.findIndex(
                (previousPrompt) => previousPrompt.id === event.id,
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
          onAdd={({ title, description, prompt, tags, favoritedAt }) => {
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
              ...userPrompts,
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
