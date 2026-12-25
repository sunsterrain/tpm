import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { GridIcon } from "../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";

import { ThemedButton } from "../ui/ThemedButton.jsx";
import { PromptLibraryEmptyCreateButton } from "../SettingsParts/PromptLibraryEmptyCreateButton.jsx";
import { PromptEditor } from "../SettingsParts/PromptEditor.jsx";
import { Trans } from "@lingui/react";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import "../ChatUtilities.jsx";
import {
  TEMPLATE_VARIABLE_REGEX,
  MENTION_REGEX,
  HORIZONTAL_RULE_SPLIT_REGEX,
} from "../state/ApplicationConstants.jsx";
import { i18n as CoreI18n } from "@lingui/core";
import { v4 as uuidv4 } from "uuid";
import { toast } from "react-hot-toast";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { SplitRow } from "../components/ui/SplitRow.jsx";
import { Text } from "../components/ui/Text.jsx";
import { Heading } from "../components/ui/Heading.jsx";
import { Paragraph } from "../components/ui/Paragraph.jsx";
import { BlueCheckbox } from "../components/common/BlueCheckbox.jsx";

import { TagsEmptyNote } from "../components/text/TagsEmptyNote.jsx";
import {
  ActivePromptTag,
  AddPromptRow,
  NothingFoundForCard,
  PhoneFilterPanel,
  PromptCardDescription,
  PromptCardTitle,
  PromptFilterRow,
  PromptLibraryColumn,
  PromptLibraryLayoutButton,
  PromptLibraryPromptActionsPanel,
  PromptLibraryPromptItemColumn,
  PromptLibraryPromptRowActionsPanel,
  PromptLibraryPromptTagButton,
  PromptLibraryTagFilterButton,
  PromptLibraryTagFilterMenu,
  PromptLibraryTagFilterMenuItem,
  PromptLibraryTagFilterRemoveButton,
  PromptTagDropdown,
  PromptTagFilter,
  PromptViewSwitch,
  SortCharactersSelect,
  TagFilterChevron,
  TagFilterIcon,
  VariableRow,
  VariableSection,
  WarningTriangleIconRow,
} from "./AddPromptButtonElements.jsx";
export function AddPromptButton({
  promptItem,
  show,
  showPrompts,
  allPrompts,
  renderStack,
  setShow,
  canUseCommunityPrompts,
  setIsPromptStoreDialogOpen: setOpen,
  value: searchText,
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
  WidthHeightView2: WidthHeightView,
  WidthHeightView: WidthHeightView3,
  renderButton,
  toggleFavorite,
  getButton,
  renderEditPromptButton,
  renderConfirmationButton,
  eI: renderPromptActions,
  setUserPrompts,
  scheduleSync,
  userPrompts,
  PromptStoreDialogView,
  isPromptStoreDialogOpen,
  localePromptStore,
}) {
  return (
    <ContainerBox className="h-screen overflow-y-auto">
      {promptItem || show ? null : (
        <Stack padding="6" space="4" spaceSm="6">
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
                <PhoneFilterPanel>{renderStack()}</PhoneFilterPanel>
              ) : null}
              <AddPromptRow>
                <ThemedButton
                  data-element-id="add-prompt-button"
                  onClick={() => setShow(true)}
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
                    onClick={() => setOpen(true)}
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
              <Stack space="4" spaceSm="6">
                <PromptFilterRow>
                  <Stack className="sm:block" hidden fullWidth>
                    {renderStack()}
                  </Stack>
                  <PromptTagFilter
                    from={searchText ? "smallFlex" : undefined}
                    layout={searchText ? undefined : "row"}
                  >
                    <PromptTagDropdown>
                      <PromptLibraryTagFilterButton data-element-id="prompt-library-tag-filter-button">
                        <TagFilterIcon />
                        <Text from="onlyPhone" block>
                          <Trans id="OYHzN1" /* Tags */ />
                        </Text>
                        <Text hidden from="small">
                          <Trans id="ym_yoX" /* Filter by Tags */ />
                        </Text>
                        <TagFilterChevron aria-hidden="true" />
                      </PromptLibraryTagFilterButton>
                      <PromptLibraryTagFilterMenu
                        data-element-id="prompt-library-tag-filter-menu"
                        width="56"
                      >
                        <Stack padding="1">
                          {tagSuggestions?.length > 0 ? (
                            tagSuggestions.map((tagSuggestion) => (
                              <PromptLibraryTagFilterMenuItem
                                data-element-id="prompt-library-tag-filter-menu-item"
                                data-element-key={tagSuggestion.id}
                                onClick={() => {
                                  setItems((previousTags) =>
                                    previousTags.some(
                                      (tag) => tag.id === tagSuggestion.id,
                                    )
                                      ? previousTags.filter(
                                          (tag) => tag.id !== tagSuggestion.id,
                                        )
                                      : [...previousTags, tagSuggestion],
                                  );
                                }}
                                key={tagSuggestion.id}
                              >
                                <BlueCheckbox
                                  data-element-id="prompt-library-tag-filter-checkbox"
                                  data-element-key={tagSuggestion.id}
                                  type="checkbox"
                                  checked={selectedTags.some(
                                    (tag) => tag.id === tagSuggestion.id,
                                  )}
                                />
                                <span>{tagSuggestion.name}</span>
                              </PromptLibraryTagFilterMenuItem>
                            ))
                          ) : (
                            <TagsEmptyNote>
                              <Trans id="JD9x0S" /* No tags */ />
                            </TagsEmptyNote>
                          )}
                        </Stack>
                      </PromptLibraryTagFilterMenu>
                    </PromptTagDropdown>
                    <SortCharactersSelect
                      data-element-id="sort-characters"
                      value={promptLibrarySortBy}
                      onChange={(event) =>
                        setPromptLibrarySortBy(event.target.value)
                      }
                    >
                      <option value="title">
                        {"↓ "}
                        <Trans id="MHrjPM" /* Title */ />
                      </option>
                      <option value="lastUsedAt">
                        <Trans id="tKCBU0" /* Last Used */ />
                      </option>
                      <option value="createdAt">
                        <Trans id="JwWiPD" /* Last Created */ />
                      </option>
                    </SortCharactersSelect>
                    <PromptViewSwitch>
                      {[
                        {
                          id: "list",
                          icon: ListLayoutIcon,
                        },
                        {
                          id: "grid",
                          icon: GridIcon,
                        },
                      ].map((item) => (
                        <PromptLibraryLayoutButton
                          data-element-id="prompt-library-layout-button"
                          data-element-key={item.id}
                          onClick={() => setPromptListLayout(item.id)}
                          className={
                            promptListLayout === item.id
                              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                              : ""
                          }
                          key={item.id}
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                        </PromptLibraryLayoutButton>
                      ))}
                    </PromptViewSwitch>
                  </PromptTagFilter>
                </PromptFilterRow>
                {selectedTags?.length > 0 ? (
                  <Row gap="2">
                    {selectedTags.map((selectedTag) => (
                      <ActivePromptTag key={selectedTag.id}>
                        <span>{selectedTag.name}</span>
                        <PromptLibraryTagFilterRemoveButton
                          data-element-id="prompt-library-tag-filter-remove-button"
                          data-element-key={selectedTag.id}
                          onClick={() => {
                            setItems((previousTags) =>
                              previousTags.filter(
                                (tag) => tag.id !== selectedTag.id,
                              ),
                            );
                          }}
                        >
                          ✕
                        </PromptLibraryTagFilterRemoveButton>
                      </ActivePromptTag>
                    ))}
                  </Row>
                ) : null}
              </Stack>
            ) : null}
          </Column>
          {hasSystemPromptsForOnlyMembers && !user && (
            <WarningTriangleIconRow>
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans
                id="m1DS6L" /* Please login to see all available prompts */
              />
            </WarningTriangleIconRow>
          )}
          {showPrompts ? (
            allPrompts.length === 0 ? (
              <CenteredRow className="h-[70vh]">
                <PromptLibraryEmptyCreateButton
                  canAddNew={true}
                  onAddClick={() => setShow(true)}
                  canBrowse={canUseCommunityPrompts}
                  onBrowseClick={() => setOpen(true)}
                />
              </CenteredRow>
            ) : filterPrompts(taggedPrompts, searchText).length === 0 ? (
              <NothingFoundForCard>
                <Trans
                  id="dk-V_P"
                  /* Nothing found for "{0}" */ values={{
                    0:
                      searchText ||
                      selectedTags
                        .map((selectedTag) => selectedTag.name)
                        .join(", "),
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
                [...(taggedPrompts || [])].sort((left, right) =>
                  left.favoritedAt && !right.favoritedAt
                    ? -1
                    : !left.favoritedAt && right.favoritedAt
                      ? 1
                      : promptLibrarySortBy === "title"
                        ? left.title.localeCompare(right.title)
                        : promptLibrarySortBy === "createdAt"
                          ? new Date(right.createdAt) - new Date(left.createdAt)
                          : promptLibrarySortBy === "lastUsedAt"
                            ? new Date(right.lastUsedAt) -
                              new Date(left.lastUsedAt)
                            : 0,
                ),
                searchText,
              )
                .filter((item) => item?.prompt)
                .map((prompt) => {
                  const prompt2 = prompt.prompt;
                  const length = (prompt2.match(TEMPLATE_VARIABLE_REGEX) || [])
                    .length;
                  const { numVars, numAgents, numQueue } = {
                    numVars: length,
                    numAgents: (prompt2.match(MENTION_REGEX) || []).length,
                    numQueue: (prompt2.match(HORIZONTAL_RULE_SPLIT_REGEX) || [])
                      .length,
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
                        <SplitRow gap="4">
                          <VariableRow
                            className={
                              promptListLayout === "list"
                                ? "sm:w-auto sm:justify-start"
                                : ""
                            }
                          >
                            <PromptCardTitle>
                              {prompt.titleMsg
                                ? i18n._(prompt.titleMsg)
                                : prompt.title}
                            </PromptCardTitle>
                            {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
                              <VariableSection>
                                {numVars > 0 ? (
                                  <Row textSize="xs" gapX="1">
                                    <WidthHeightView className="w-3 h-3" />
                                    {numVars}{" "}
                                    {numVars === 1 ? (
                                      <Trans id="48CuDM" /* variable */ />
                                    ) : (
                                      <Trans id="_AB7hm" /* variables */ />
                                    )}
                                  </Row>
                                ) : null}
                                {numAgents > 0 ? (
                                  <Row textSize="xs" gapX="1">
                                    <ChatbotIcon className="w-3 h-3" />
                                    {numAgents}{" "}
                                    {numAgents === 1 ? (
                                      <Trans id="fcYF58" /* agent */ />
                                    ) : (
                                      <Trans id="ftfADk" /* agents */ />
                                    )}
                                  </Row>
                                ) : null}
                                {numQueue > 0 ? (
                                  <Row textSize="xs" gapX="1">
                                    <WidthHeightView3 className="w-3 h-3" />
                                    {numQueue} <Trans id="E3ezcL" /* queue */ />
                                  </Row>
                                ) : null}
                              </VariableSection>
                            ) : null}
                          </VariableRow>
                          {promptListLayout === "list" ? (
                            <PromptLibraryPromptRowActionsPanel
                              data-element-id="prompt-library-prompt-row-actions-panel"
                              data-element-key={prompt.id}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                            >
                              {renderButton({
                                elementId: "prompt-library-favorite-button",
                                tooltipContent: prompt?.favoritedAt
                                  ? CoreI18n._({
                                      id: "oGlwk-" /* Unfavorite */,
                                    })
                                  : CoreI18n._({
                                      id: "6Ki4Pv" /* Favorite */,
                                    }),
                                iconClassName: prompt?.favoritedAt
                                  ? "!text-yellow-500 dark:group-hover:!text-yellow-500"
                                  : "",
                                icon: prompt.favoritedAt
                                  ? StarFilledIcon
                                  : StarOutlineIcon,
                                onClick: () => toggleFavorite(prompt),
                              })}
                              {prompt.isOrgPrompt ? null : (
                                <>
                                  {getButton({
                                    prompt,
                                  })}
                                  {renderEditPromptButton({
                                    prompt,
                                  })}
                                  {renderConfirmationButton({
                                    prompt,
                                  })}
                                </>
                              )}
                              <div className="ms-2">
                                {renderPromptActions({
                                  prompt,
                                })}
                              </div>
                            </PromptLibraryPromptRowActionsPanel>
                          ) : null}
                        </SplitRow>
                        {prompt.description || prompt.tags?.length > 0 ? (
                          <Row
                            gap="4"
                            justify={
                              promptListLayout === "list"
                                ? undefined
                                : "between"
                            }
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
                        from={
                          promptListLayout === "list" ? "onlyPhone" : undefined
                        }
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
                            icon: prompt.favoritedAt
                              ? StarFilledIcon
                              : StarOutlineIcon,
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
      {promptItem || show ? (
        <PromptEditor
          promptItem={promptItem}
          onUpdate={(event) => {
            setUserPrompts((previousPrompts) => {
              const index = previousPrompts.findIndex(
                (previousPrompt) => previousPrompt.id === event.id,
              );
              if (index === -1) return previousPrompts;
              const updatedPrompts = [...previousPrompts];
              updatedPrompts[index] = event;
              return updatedPrompts;
            });
            setPromptItem(null);
            scheduleSync();
          }}
          show={show}
          setShow={setShow}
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
            setShow(false);
            scheduleSync();
          }}
          onCancel={() => {
            setShow(false);
            setPromptItem(null);
          }}
          tagSuggestions={tagSuggestions}
        />
      ) : null}
      {canUseCommunityPrompts ? (
        <PromptStoreDialogView
          open={isPromptStoreDialogOpen}
          setOpen={setOpen}
          onSelected={(event) => {
            setUserPrompts([
              ...(userPrompts || []),
              ...event
                .map((item) =>
                  localePromptStore.find(
                    (storePrompt) => storePrompt.id === item,
                  ),
                )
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
