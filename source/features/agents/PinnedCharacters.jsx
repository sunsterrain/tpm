import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { SortableItem } from "../../shared/ui/SortableItem.jsx";
import { LayoutSwitcherOptionButton } from "../chat/conversation/LayoutSwitcherOptionButton.jsx";
import {
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
} from "./agentPreferences.js";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../../shared/constants/ApplicationConstants.js";
import { isAgentPinned } from "./agents.js";
import { useUserCharacters } from "./useUserCharacters.js";
import { Trans } from "@lingui/react";
import {
  arrayMove,
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import sortBy from "lodash/sortBy";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { Handle, Dragging } from "../../shared/ui/Dragging.jsx";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { PinnedAgentsLink } from "../../shared/ui/buttons/PinnedAgentsLink.jsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.jsx";
import {
  AgentsPinnedCancelButton,
  AgentsPinnedSaveButton,
  AgentsPinnedUnpinButton,
  CharacterTitle,
  PinnedCharacterList,
  SingleCharacterContainer,
  YourAiAgentsColumn,
  YourAiAgentsSection,
} from "./PinnedCharactersElements.jsx";

export function PinnedCharacters({
  systemCharacters = [],
  onCharacterSelected,
  onOpen,
  allowOpen,
  showDefaultCharacters,
}) {
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [pinnedCharacterLayout, setPinnedCharacterLayout] =
    usePinnedCharacterLayout("list");
  const [pinnedCharacterOrder, setPinnedCharacterOrder] =
    usePinnedCharacterOrder(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftOrder, setDraftOrder] = useState([]);
  const [removedIDs, setRemovedIDs] = useState({});
  const amount =
    (
      useMemo(
        () =>
          showDefaultCharacters
            ? userCharacters
            : (userCharacters || []).filter(
                (userCharacter) => userCharacter.type !== "system",
              ),
        [showDefaultCharacters, userCharacters],
      ) || []
    ).length + (systemCharacters || []).length;
  const allCharacters = useMemo(
    () =>
      [...(userCharacters || []), ...(systemCharacters || [])]
        .filter(Boolean)
        .filter((character) =>
          isAgentPinned({
            character,
            characterSettings,
          }),
        ),
    [userCharacters, systemCharacters, characterSettings],
  );
  const pinnedCharacterOrder2 = isEditing ? draftOrder : pinnedCharacterOrder;
  const visibleCharacters = isEditing
    ? allCharacters.filter((character) => !removedIDs[character.id])
    : allCharacters;
  const sortedCharacters = sortBy(visibleCharacters, function (character) {
    const index = pinnedCharacterOrder2?.indexOf(character.id);
    return index !== -1 ? index : pinnedCharacterOrder2.length;
  });
  useEffect(() => {
    if (
      userCharacters &&
      !(pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder))
    ) {
      setPinnedCharacterOrder(
        sortedCharacters.map((character) => character.id),
      );
    }
  }, [userCharacters]);
  const _ = (character) => {
    onCharacterSelected(character);
  };
  if (allCharacters.length) {
    return (
      <ContainerBox
        data-element-id="pinned-characters-container"
        mx="auto"
        antialiased
        mb="4"
        style={{
          maxWidth: DEFAULT_CONTENT_WIDTH,
        }}
      >
        <YourAiAgentsColumn>
          <Stack
            data-element-id="pinned-characters-header"
            layout="inline"
            justify="between"
            fullWidth
            align={isEditing ? undefined : "center"}
          >
            <Row
              group
              className={joinClassNames(
                isEditing
                  ? "flex-col space-y-0.5 items-start"
                  : "items-center gap-2 sm:gap-4",
              )}
              align="none"
            >
              <YourAiAgentsSection>
                <Trans id="NTiTcj" /* Your AI agents */ />
              </YourAiAgentsSection>
              {isEditing ? (
                <Box tone="body" textSize="xs" className="leading-4">
                  <Trans
                    id="CjQccY" /* Tips: Drag to reorder your current AI agents */
                  />
                </Box>
              ) : null}
              {allowOpen && !isEditing ? (
                <LayoutSwitcherOptionButton
                  onLayoutChange={setPinnedCharacterLayout}
                  defaultLayout={pinnedCharacterLayout}
                  className="opacity-100 group-hover:opacity-100 sm:opacity-0"
                />
              ) : null}
            </Row>
            {allowOpen ? (
              isEditing ? (
                <Row gapX="2" align="none">
                  <AgentsPinnedCancelButton
                    data-element-id="agents-pinned-cancel-button"
                    onClick={() => {
                      setDraftOrder(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(false);
                    }}
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </AgentsPinnedCancelButton>
                  <AgentsPinnedSaveButton
                    data-element-id="agents-pinned-save-button"
                    onClick={() => {
                      setPinnedCharacterOrder(draftOrder);
                      const characterSettings2 = {
                        ...characterSettings,
                      };
                      new Set([
                        ...(systemCharacters || []).map(
                          (systemCharacter) => systemCharacter.id,
                        ),
                        ...Object.keys(characterSettings),
                      ]).forEach((item) => {
                        if (removedIDs[item]) {
                          characterSettings2[item] = {
                            ...characterSettings2[item],
                            pinned: false,
                          };
                        }
                      });
                      setCharacterSettings(characterSettings2);
                      setUserCharacters((previousUserCharacters) =>
                        (previousUserCharacters || []).map(
                          (previousUserCharacter) =>
                            removedIDs[previousUserCharacter.id]
                              ? {
                                  ...previousUserCharacter,
                                  pinned: false,
                                  syncedAt: null,
                                }
                              : previousUserCharacter,
                        ),
                      );
                      setTimeout(() => {
                        setIsEditing(false);
                      }, 100);
                    }}
                  >
                    <Trans id="tfDRzk" /* Save */ />
                  </AgentsPinnedSaveButton>
                </Row>
              ) : (
                <Row className="h-6" justify="start" gap="4">
                  <PinnedAgentsLink
                    data-element-id="agents-pinned-edit-button"
                    onClick={() => {
                      setDraftOrder(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(true);
                    }}
                  >
                    <Trans id="ePK91l" /* Edit */ />
                  </PinnedAgentsLink>
                  <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700" />
                  <PinnedAgentsLink
                    data-element-id="agents-pinned-view-all-button"
                    onClick={onOpen}
                  >
                    <Trans
                      id="nDMP_Q"
                      /* View all ({count}) */ values={{
                        count: amount,
                      }}
                    />
                  </PinnedAgentsLink>
                </Row>
              )
            ) : null}
          </Stack>
          <Dragging
            onDragEnd={({ active, over }) => {
              if (over && active.id !== over.id) {
                const mapped = sortedCharacters.map(
                  (character) => character.id,
                );
                const index = mapped.indexOf(active.id);
                const mappedIndex = mapped.indexOf(over.id);
                setDraftOrder(arrayMove(mapped, index, mappedIndex));
              }
            }}
          >
            <SortableContext
              items={sortedCharacters}
              strategy={rectSortingStrategy}
              disabled={!isEditing}
            >
              <div
                data-element-id="pinned-characters-list"
                className={joinClassNames(
                  pinnedCharacterLayout === "list"
                    ? "w-full grid grid-cols-1 @[641px]:grid-cols-2 gap-4"
                    : "grid grid-cols-2 @[641px]:grid-cols-3 @[769px]:grid-cols-4 gap-x-4 gap-y-8 w-full",
                )}
              >
                {sortedCharacters.map((character) => (
                  <SortableItem id={character.id} key={character.id}>
                    <SingleCharacterContainer
                      data-element-id="single-character-container"
                      data-element-key={character.id}
                      tabIndex="0"
                      onKeyDown={(event) => {
                        if (event.key === "Enter") {
                          _(character);
                        }
                      }}
                      onClick={() => {
                        if (!isEditing) {
                          _(character);
                        }
                      }}
                      justify={
                        pinnedCharacterLayout === "list" ? "start" : "center"
                      }
                      align={
                        pinnedCharacterLayout === "list" ? undefined : "center"
                      }
                      className={joinClassNames(
                        "min-h-[76px]",
                        isEditing
                          ? "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab"
                          : "cursor-pointer",
                        isEditing
                          ? pinnedCharacterLayout === "list"
                            ? "py-[calc(0.5rem-1px)] ps-[29px] pe-7"
                            : "p-[calc(0.5rem-1px)]"
                          : "",
                      )}
                    >
                      {isEditing ? null : (
                        <span
                          className={joinClassNames(
                            pinnedCharacterLayout === "list"
                              ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
                              : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
                            "absolute inset-0 -z-0 rounded-lg group-hover:bg-slate-900/10 transition-colors dark:group-hover:bg-white/20",
                          )}
                        />
                      )}
                      {allowOpen && isEditing ? (
                        <>
                          <CenteredRow
                            position="absolute"
                            rounded="full"
                            tone="body"
                            className={
                              pinnedCharacterLayout === "list"
                                ? "top-1/2 -translate-y-1/2 start-1"
                                : "top-1.5 start-1.5"
                            }
                          >
                            <Handle className="w-[18px] h-[18px] shrink-0" />
                          </CenteredRow>
                          <AgentsPinnedUnpinButton
                            data-element-id="agents-pinned-unpin-button"
                            data-element-key={character.id}
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                              setRemovedIDs((previousRecord) => ({
                                ...previousRecord,
                                [character.id]: true,
                              }));
                              setDraftOrder((previousItems) =>
                                previousItems.filter(
                                  (previousItem) =>
                                    previousItem !== character.id,
                                ),
                              );
                            }}
                          >
                            <CloseIcon className="w-[18px] h-[18px]" />
                          </AgentsPinnedUnpinButton>
                        </>
                      ) : null}
                      <Stack
                        fullHeight
                        align="center"
                        justify="start"
                        className={
                          pinnedCharacterLayout === "list"
                            ? "flex gap-4"
                            : "inline-flex flex-col gap-2"
                        }
                      >
                        <div
                          className={joinClassNames(
                            pinnedCharacterLayout === "list"
                              ? "flex-shrink-0 flex-col justify-start items-start inline-flex"
                              : "shrink basis-0 flex-col justify-start items-start flex",
                          )}
                        >
                          <ResolvedImageAndCharacterAvatar
                            character={character}
                            size={
                              pinnedCharacterLayout === "list"
                                ? "size10"
                                : "size16"
                            }
                          />
                        </div>
                        <PinnedCharacterList
                          layout={
                            pinnedCharacterLayout === "list" ? "inline" : "row"
                          }
                        >
                          <CharacterTitle
                            data-element-id="character-title"
                            className={joinClassNames(
                              "font-inter",
                              pinnedCharacterLayout === "list"
                                ? ""
                                : "text-center self-stretch",
                            )}
                          >
                            {character.title}
                          </CharacterTitle>
                          <TwoLineDescription
                            data-element-id="character-description"
                            tone="body"
                            textAlign={
                              pinnedCharacterLayout === "list"
                                ? undefined
                                : "center"
                            }
                            className="font-inter"
                          >
                            {character.description}
                          </TwoLineDescription>
                        </PinnedCharacterList>
                      </Stack>
                    </SingleCharacterContainer>
                  </SortableItem>
                ))}
              </div>
            </SortableContext>
          </Dragging>
        </YourAiAgentsColumn>
      </ContainerBox>
    );
  }
  return null;
}
