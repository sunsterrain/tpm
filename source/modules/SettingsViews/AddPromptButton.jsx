import { StarOutlineIcon } from "../icons/StarOutlineIcon.jsx";
import { StarFilledIcon } from "../icons/StarFilledIcon.jsx";
import { ChatbotIcon } from "../icons/ChatbotIcon.jsx";
import { WarningTriangleIcon } from "../icons/WarningTriangleIcon.jsx";
import { GridIcon } from "../icons/GridIcon.jsx";
import { ListLayoutIcon } from "../icons/ListLayoutIcon.jsx";
import { ChevronDownIcon } from "../icons/ChevronDownIcon.jsx";
import { TagIcon } from "../icons/TagIcon.jsx";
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
import { Button } from "../components/ui/Button.jsx";
import { Box } from "../components/ui/Box.jsx";
import { Dropdown } from "../components/ui/Dropdown.jsx";
import { MenuPanel } from "../components/ui/MenuPanel.jsx";
import { MenuTrigger } from "../components/ui/MenuTrigger.jsx";
export function AddPromptButton({
  promptItem,
  show,
  showPrompts,
  allPrompts,
  renderStack,
  setShow,
  canUseCommunityPrompts,
  setFlag: setOpen,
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
  WidthHeightView3,
  renderButton,
  ew2: toggleFavorite,
  getButton,
  getButton2,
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
            <Column
              align="start"
              justify="between"
              gap="4"
              gapSm="2"
              responsiveRow
            >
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
                <Stack
                  layout="block"
                  fullWidth
                  from="onlyPhone"
                  className="sm:w-0"
                >
                  {renderStack()}
                </Stack>
              ) : null}
              <Row
                align="end"
                justify="end"
                gap="2"
                fullWidth
                className="sm:w-fit"
              >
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
              </Row>
            </Column>
            {showPrompts && allPrompts.length !== 0 ? (
              <Stack space="4" spaceSm="6">
                <Row
                  className="sm:justify-normal"
                  justify="end"
                  gap="2"
                  gapSm="4"
                  fullWidth
                >
                  <Stack className="sm:block" hidden fullWidth>
                    {renderStack()}
                  </Stack>
                  <Stack
                    align="center"
                    justify="end"
                    gap="2"
                    gapSm="4"
                    from={searchText ? "smallFlex" : undefined}
                    layout={searchText ? undefined : "row"}
                    className="sm:justify-normal"
                  >
                    <Dropdown
                      position="relative"
                      layout="inline"
                      align="start"
                      className="self-stretch"
                    >
                      <MenuTrigger
                        data-element-id="prompt-library-tag-filter-button"
                        layout="row"
                        padding="cozy"
                        rounded="lg"
                        gap="1.5"
                        scale="sm"
                        truncate
                        border
                        line="medium"
                        fullHeight
                        className="dark:border-gray-700 dark:bg-zinc-800"
                      >
                        <TagIcon className="dark:text-gray-400 text-gray-600 h-4 w-4 shrink-0" />
                        <Text from="onlyPhone" block>
                          <Trans id="OYHzN1" /* Tags */ />
                        </Text>
                        <Text hidden from="small">
                          <Trans id="ym_yoX" /* Filter by Tags */ />
                        </Text>
                        <ChevronDownIcon
                          className="ms-2 -me-1 h-3 w-3 sm:h-4 sm:w-4 shrink-0 dark:text-gray-400 text-gray-700"
                          aria-hidden="true"
                        />
                      </MenuTrigger>
                      <MenuPanel
                        data-element-id="prompt-library-tag-filter-menu"
                        placement="start"
                        rounded="md"
                        offset="2"
                        layer="20"
                        width="56"
                        grow="topStart"
                        scroll="auto"
                        quiet
                        shadow="lg"
                        className="max-h-[300px] bg-white dark:bg-zinc-800 dark:ring-gray-700 ring-1 ring-gray-200"
                      >
                        <Stack padding="1">
                          {tagSuggestions?.length > 0 ? (
                            tagSuggestions.map((tagSuggestion) => (
                              <Row
                                data-element-id="prompt-library-tag-filter-menu-item"
                                data-element-key={tagSuggestion.id}
                                px="3"
                                py="2"
                                textSize="sm"
                                className="dark:hover:bg-white/20 hover:bg-gray-100"
                                rounded="md"
                                extraClassName="transition-all"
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
                              </Row>
                            ))
                          ) : (
                            <Paragraph
                              py="2"
                              scale="sm"
                              tone="grayMuted"
                              layout="center"
                            >
                              <Trans id="JD9x0S" /* No tags */ />
                            </Paragraph>
                          )}
                        </Stack>
                      </MenuPanel>
                    </Dropdown>
                    <select
                      data-element-id="sort-characters"
                      className="self-stretch flex w-fit rounded-lg py-2 ps-3 pe-7 sm:pe-8 border-gray-300 dark:border-gray-700 dark:bg-zinc-800 text-sm focus:ring-0 focus:border-gray-200 dark:focus:border-zinc-600"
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
                    </select>
                    <Box
                      hoverFill="grayZinc"
                      from="smallFlex"
                      rounded="md"
                      fitWidth
                      group
                      tone="captionGray"
                      transition="colors"
                      justifySm="center"
                    >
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
                        <Button
                          data-element-id="prompt-library-layout-button"
                          data-element-key={item.id}
                          onClick={() => setPromptListLayout(item.id)}
                          rounded="md"
                          padding="slim"
                          border
                          line="transparent"
                          fullHeight
                          className={
                            promptListLayout === item.id
                              ? "bg-gray-200 text-gray-800 group-hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:group-hover:bg-zinc-600 dark:text-gray-300"
                              : ""
                          }
                          key={item.id}
                        >
                          <item.icon className="h-4 w-4 shrink-0" />
                        </Button>
                      ))}
                    </Box>
                  </Stack>
                </Row>
                {selectedTags?.length > 0 ? (
                  <Row gap="2">
                    {selectedTags.map((item) => (
                      <Stack
                        tone="grayLabel"
                        layout="inline"
                        align="center"
                        rounded="md"
                        textSize="xs"
                        weight="medium"
                        gapX="1.5"
                        px="2"
                        py="1"
                        cursor="default"
                        transition="all"
                        className="ring-1 ring-inset ring-gray-200 focus-visible:outline-gray-600 dark:ring-gray-600"
                        key={item.id}
                      >
                        <span>{item.name}</span>
                        <Button
                          data-element-id="prompt-library-tag-filter-remove-button"
                          data-element-key={item.id}
                          onClick={() => {
                            setItems((previousTags) =>
                              previousTags.filter((tag) => tag.id !== item.id),
                            );
                          }}
                          hoverTone="black"
                          transition="colors"
                          position="relative"
                          layer="10"
                        >
                          ✕
                        </Button>
                      </Stack>
                    ))}
                  </Row>
                ) : null}
              </Stack>
            ) : null}
          </Column>
          {hasSystemPromptsForOnlyMembers && !user && (
            <CenteredRow
              gap="2"
              tone="error"
              rounded="lg"
              padding="4"
              extraClassName="bg-red-500/10"
              fullWidth
            >
              <WarningTriangleIcon className="w-5 h-5" />
              <Trans
                id="m1DS6L" /* Please login to see all available prompts */
              />
            </CenteredRow>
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
              <Box
                tone="grayBody"
                line="grayZincStrong"
                padding="4"
                rounded="lg"
                textAlign="center"
                bordered
                dashed
              >
                <Trans
                  id="dk-V_P"
                  /* Nothing found for "{0}" */ values={{
                    0:
                      searchText ||
                      selectedTags.map((item) => item.name).join(", "),
                  }}
                />
              </Box>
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
                  let prompt2;
                  let length;
                  length = (
                    (prompt2 = prompt.prompt).match(TEMPLATE_VARIABLE_REGEX) ||
                    []
                  ).length;
                  const { numVars, numAgents, numQueue } = {
                    numVars: length,
                    numAgents: (prompt2.match(MENTION_REGEX) || []).length,
                    numQueue: (prompt2.match(HORIZONTAL_RULE_SPLIT_REGEX) || [])
                      .length,
                  };
                  return (
                    <Column
                      data-element-id="prompt-library-prompt-item"
                      data-element-key={prompt.id}
                      justify="between"
                      gap="4"
                      fullWidth
                      padding="4"
                      rounded="xl"
                      bordered
                      fullHeight
                      group
                      line="grayMid"
                      transition="all"
                      cursor={prompt.isOrgPrompt ? "default" : "pointer"}
                      className="hover:shadow-md"
                      onClick={() => {
                        if (!prompt.isOrgPrompt) {
                          setPromptItem(prompt);
                        }
                      }}
                      key={prompt.id}
                    >
                      <Column gap="3">
                        <SplitRow gap="4">
                          <Row
                            gap="4"
                            minZero
                            justify="between"
                            fullWidth
                            className={
                              promptListLayout === "list"
                                ? "sm:w-auto sm:justify-start"
                                : ""
                            }
                            align="none"
                          >
                            <Heading
                              level={3}
                              truncate
                              leading="5"
                              scale="lg"
                              weight="semibold"
                            >
                              {prompt.titleMsg
                                ? i18n._(prompt.titleMsg)
                                : prompt.title}
                            </Heading>
                            {numVars > 0 || numAgents > 0 || numQueue > 0 ? (
                              <Stack
                                tone="grayMuted"
                                layout="row"
                                align="center"
                                justify="end"
                                gapX="2"
                                nowrap
                                className="sm:opacity-0 sm:w-0 group-hover:opacity-100 group-hover:w-auto group-[&[data-open=true]]:opacity-100 group-[&[data-open=true]]:w-auto"
                              >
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
                              </Stack>
                            ) : null}
                          </Row>
                          {promptListLayout === "list" ? (
                            <Box
                              data-element-id="prompt-library-prompt-row-actions-panel"
                              data-element-key={prompt.id}
                              onClick={(event) => {
                                event.stopPropagation();
                              }}
                              from="smallFlex"
                              align="center"
                              className="sm:w-auto w-0"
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
                                  {getButton2({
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
                            </Box>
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
                              <Paragraph
                                style={{
                                  overflowWrap: "anywhere",
                                }}
                                scale="sm"
                                lineClamp="1"
                                className="first-letter:capitalize text-gray-800 dark:text-gray-300"
                              >
                                {prompt.descriptionMsg
                                  ? i18n._(prompt.descriptionMsg)
                                  : prompt.description}
                              </Paragraph>
                            ) : null}
                            {prompt.tags?.length ? (
                              <Row gap="1">
                                {prompt.tags.slice(0, 3).map((tag) => (
                                  <Button
                                    data-element-id="prompt-library-prompt-tag-button"
                                    data-element-key={tag.id}
                                    layout="inlineRow"
                                    padding="mini"
                                    tone="grayLabel"
                                    rounded="md"
                                    weight="medium"
                                    transition="all"
                                    scale="xs"
                                    gapX="1.5"
                                    className="whitespace-normal sm:whitespace-nowrap ring-1 ring-inset ring-gray-200 hover:bg-gray-50 focus-visible:outline-gray-600 dark:hover:bg-gray-600/30 dark:ring-gray-600"
                                    onClick={(event) => {
                                      event.stopPropagation();
                                      setItems([tag]);
                                    }}
                                    key={tag.id}
                                  >
                                    {tag.name}
                                  </Button>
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
                      <Stack
                        data-element-id="prompt-library-prompt-actions-panel"
                        data-element-key={prompt.id}
                        onClick={(event) => {
                          event.stopPropagation();
                        }}
                        align="center"
                        justify="between"
                        gap="4"
                        fullWidth
                        pt="3"
                        borderTop
                        layout="row"
                        line="grayFaint"
                        from={
                          promptListLayout === "list" ? "onlyPhone" : undefined
                        }
                        className="dark:border-zinc-800"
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
                              {getButton2({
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
                      </Stack>
                    </Column>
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
                (item) => item.id === event.id,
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
