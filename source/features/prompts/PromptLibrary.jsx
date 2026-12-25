import { PromptLibraryHeader } from "./PromptLibraryHeader.jsx";
import { PromptCardSummary } from "./PromptCardSummary.jsx";

import { StarOutlineIcon } from "../../shared/icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../../shared/icons/StarFilledIcon.jsx";

import { WarningTriangleIcon } from "../../shared/icons/WarningTriangleIcon.jsx";

import { EmptyPromptLibrary } from "./EmptyPromptLibrary.jsx";
import { PromptEditor } from "./PromptEditor.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../../shared/constants/ApplicationConstants.js";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Column } from "../../shared/ui/Column.jsx";
import { Row } from "../../shared/ui/Row.jsx";

import { Text } from "../../shared/ui/Text.jsx";

import {
  NothingFoundForCard,
  PromptCardDescription,
  PromptLibraryPromptActionsPanel,
  PromptLibraryPromptItemColumn,
  PromptLibraryPromptTagButton,
  WarningTriangleIconRow,
} from "./PromptLibraryElements.jsx";

export function PromptLibrary({
  promptItem,
  isPromptEditorOpen,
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
  hasSystemPromptsForOnlyMembers,
  user,
  filterPrompts,
  taggedPrompts,
  setPromptItem,
  i18n,
  HexagonIcon,
  LibraryIcon,
  renderButton,
  toggleFavorite,
  getButton,
  renderEditPromptButton,
  renderConfirmationButton,
  renderPromptActions,
  setUserPrompts,
  scheduleSync,
  userPrompts,
  PromptStoreDialogView,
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
            renderSearchInput={renderSearchInput}
            setIsPromptEditorOpen={setIsPromptEditorOpen}
            canUseCommunityPrompts={canUseCommunityPrompts}
            openPromptStore={openPromptStore}
            searchText={searchText}
            tagSuggestions={tagSuggestions}
            setItems={setItems}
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
              {filterPrompts(
                [...(taggedPrompts || [])].sort((left, right) => {
                  if (left.favoritedAt && !right.favoritedAt) return -1;
                  if (!left.favoritedAt && right.favoritedAt) return 1;
                  if (promptLibrarySortBy === "title") return left.title.localeCompare(right.title);
                  if (promptLibrarySortBy === "createdAt")
                    return new Date(right.createdAt) - new Date(left.createdAt);
                  if (promptLibrarySortBy === "lastUsedAt")
                    return new Date(right.lastUsedAt) - new Date(left.lastUsedAt);
                  return 0;
                }),
                searchText,
              )
                .filter((item) => item?.prompt)
                .map((prompt) => {
                  const promptText = prompt.prompt;
                  const length = (promptText.match(TEMPLATE_VARIABLE_REGEX) || []).length;
                  const { numVars, numAgents, numQueue } = {
                    numVars: length,
                    numAgents: (promptText.match(MENTION_REGEX) || []).length,
                    numQueue: (promptText.match(HORIZONTAL_RULE_SPLIT_REGEX) || []).length,
                  };
                  return (
                    <PromptLibraryPromptItemColumn
                      data-element-id="prompt-library-prompt-item"
                      data-element-key={prompt.id}
                      cursor={prompt.isOrgPrompt ? "default" : "pointer"}
                      onClick={() => {
                        if (!prompt.isOrgPrompt) {
                          setPromptItem(prompt);
                        }
                      }}
                      key={prompt.id}
                    >
                      <Column gap="3">
                        <PromptCardSummary
                          promptListLayout={promptListLayout}
                          prompt={prompt}
                          i18n={i18n}
                          numVars={numVars}
                          numAgents={numAgents}
                          numQueue={numQueue}
                          HexagonIcon={HexagonIcon}
                          LibraryIcon={LibraryIcon}
                          renderButton={renderButton}
                          toggleFavorite={toggleFavorite}
                          getButton={getButton}
                          renderEditPromptButton={renderEditPromptButton}
                          renderConfirmationButton={renderConfirmationButton}
                          renderPromptActions={renderPromptActions}
                        />
                        {prompt.description || prompt.tags?.length > 0 ? (
                          <Row
                            gap="4"
                            justify={promptListLayout === "list" ? undefined : "between"}
                          >
                            {prompt.description ? (
                              <PromptCardDescription
                                style={{
                                  overflowWrap: "anywhere",
                                }}
                              >
                                {prompt.descriptionMsg
                                  ? i18n._(prompt.descriptionMsg)
                                  : prompt.description}
                              </PromptCardDescription>
                            ) : null}
                            {prompt.tags?.length ? (
                              <Row gap="1">
                                {prompt.tags.slice(0, 3).map((tag) => (
                                  <PromptLibraryPromptTagButton
                                    data-element-id="prompt-library-prompt-tag-button"
                                    data-element-key={tag.id}
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      setItems([tag]);
                                    }}
                                    key={tag.id}
                                  >
                                    {tag.name}
                                  </PromptLibraryPromptTagButton>
                                ))}
                                {prompt.tags.length > 3 && (
                                  <Text scale="xs" tone="grayMuted">
                                    +{prompt.tags.length - 3}
                                  </Text>
                                )}
                              </Row>
                            ) : null}
                          </Row>
                        ) : null}
                      </Column>
                      <PromptLibraryPromptActionsPanel
                        data-element-id="prompt-library-prompt-actions-panel"
                        data-element-key={prompt.id}
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                        from={promptListLayout === "list" ? "onlyPhone" : undefined}
                      >
                        <Row>
                          {renderButton({
                            elementId: "prompt-library-favorite-button",
                            tooltipContent: prompt?.favoritedAt
                              ? CoreI18n._({
                                  id: "oGlwk-" /* Unfavorite */,
                                })
                              : CoreI18n._({
                                  id: "6Ki4Pv" /* Favorite */,
                                }),
                            iconClassName: prompt.favoritedAt
                              ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                              : "",
                            icon: prompt.favoritedAt ? StarFilledIcon : StarOutlineIcon,
                            onClick: () => toggleFavorite(prompt),
                          })}
                          {prompt.isOrgPrompt ? null : (
                            <Row>
                              {getButton({
                                prompt,
                              })}
                              {renderEditPromptButton({
                                prompt,
                              })}
                              {renderConfirmationButton({
                                prompt,
                              })}
                            </Row>
                          )}
                        </Row>
                        {renderPromptActions({
                          prompt,
                        })}
                      </PromptLibraryPromptActionsPanel>
                    </PromptLibraryPromptItemColumn>
                  );
                })}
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
        <PromptStoreDialogView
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
