import { CloseIcon } from "../icons/CloseIcon.jsx";
import { SortableItem } from "../ui/SortableItem.jsx";
import {
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
  LayoutSwitcherOptionButtonView,
} from "../ChatPage.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { DEFAULT_CONTENT_WIDTH } from "../state/ApplicationConstants.jsx";
import { isAgentPinned } from "../ChatUtilities.jsx";
import { useUserCharacters } from "../agents/UserCharactersHook.jsx";
import { Trans } from "@lingui/react";
import {
  arrayMove,
  SortableContext,
  rectSortingStrategy,
} from "@dnd-kit/sortable";
import { useEffect, useMemo, useState } from "react";
import sortBy from "lodash/sortBy";
import { ContainerBox } from "../components/ui/ContainerBox.jsx";
import { Stack } from "../components/ui/Stack.jsx";
import { CenteredRow } from "../components/ui/CenteredRow.jsx";
import { Column } from "../components/ui/Column.jsx";
import { Row } from "../components/ui/Row.jsx";
import { Button } from "../components/ui/Button.jsx";
import { LinkButton } from "../components/ui/LinkButton.jsx";
import { Dragging as SharedDragging, Handle } from "../Dragging.jsx";
import { joinClassNames } from "../ui/joinClassNames.jsx";
import { Box } from "../components/ui/Box.jsx";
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
  const [items, setItems] = useState([]);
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
  const pinnedCharacterOrder2 = isEditing ? items : pinnedCharacterOrder;
  const visibleCharacters = isEditing
    ? allCharacters.filter((item) => !removedIDs[item.id])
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
      setPinnedCharacterOrder(sortedCharacters.map((item) => item.id));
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
        <Column align="center" justify="center" gapY="4" pt="8">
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
              <Stack
                layout="row"
                align="center"
                textSize="base"
                weight="semibold"
                nowrap
                className="md:text-lg leading-7 font-inter"
              >
                <Trans id="NTiTcj" /* Your AI agents */ />
              </Stack>
              {isEditing ? (
                <Box tone="body" textSize="xs" className="leading-4">
                  <Trans
                    id="CjQccY" /* Tips: Drag to reorder your current AI agents */
                  />
                </Box>
              ) : null}
              {allowOpen && !isEditing ? (
                <LayoutSwitcherOptionButtonView
                  onLayoutChange={setPinnedCharacterLayout}
                  defaultLayout={pinnedCharacterLayout}
                  className="opacity-100 group-hover:opacity-100 sm:opacity-0"
                />
              ) : null}
            </Row>
            {allowOpen ? (
              isEditing ? (
                <Row gapX="2" align="none">
                  <Button
                    data-element-id="agents-pinned-cancel-button"
                    onClick={() => {
                      setItems(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(false);
                    }}
                    variant="menu"
                    rounded="lg"
                    weight="semibold"
                    layout="row"
                    scale="sm"
                    outlineOffset
                    h="9"
                    outlineColor="slateMid"
                    leading="5"
                    className="px-3.5 dark:outline-slate-400"
                  >
                    <Trans id="dEgA5A" /* Cancel */ />
                  </Button>
                  <Button
                    data-element-id="agents-pinned-save-button"
                    onClick={() => {
                      setPinnedCharacterOrder(items);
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
                    variant="blue"
                    layout="row"
                    rounded="lg"
                    weight="semibold"
                    scale="sm"
                    outlineOffset
                    h="9"
                    leading="5"
                    className="px-3.5"
                  >
                    <Trans id="tfDRzk" /* Save */ />
                  </Button>
                </Row>
              ) : (
                <Row className="h-6" justify="start" gap="4">
                  <LinkButton
                    data-element-id="agents-pinned-edit-button"
                    onClick={() => {
                      setItems(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(true);
                    }}
                    variant="linkHover"
                    weight="semibold"
                    transition="colors"
                    scale="sm"
                    align="center"
                    className="md:text-base leading-normal font-inter"
                  >
                    <Trans id="ePK91l" /* Edit */ />
                  </LinkButton>
                  <div className="h-6 w-[1px] bg-slate-200 dark:bg-slate-700" />
                  <LinkButton
                    data-element-id="agents-pinned-view-all-button"
                    onClick={onOpen}
                    variant="linkHover"
                    weight="semibold"
                    transition="colors"
                    scale="sm"
                    align="center"
                    className="md:text-base leading-normal font-inter"
                  >
                    <Trans
                      id="nDMP_Q"
                      /* View all ({count}) */ values={{
                        count: amount,
                      }}
                    />
                  </LinkButton>
                </Row>
              )
            ) : null}
          </Stack>
          <SharedDragging
            onDragEnd={({ active, over }) => {
              if (over && active.id !== over.id) {
                const mapped = sortedCharacters.map((item) => item.id);
                const index = mapped.indexOf(active.id);
                const mappedIndex = mapped.indexOf(over.id);
                setItems(arrayMove(mapped, index, mappedIndex));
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
                    <Stack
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
                      layout="inline"
                      fullWidth
                      position="relative"
                      rounded="lg"
                      fullHeight
                      group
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
                          <Button
                            data-element-id="agents-pinned-unpin-button"
                            data-element-key={character.id}
                            onClick={(event) => {
                              event.preventDefault();
                              event.stopPropagation();
                              setRemovedIDs((previousRecord) => ({
                                ...previousRecord,
                                [character.id]: true,
                              }));
                              setItems((previousItems) =>
                                previousItems.filter(
                                  (previousItem) =>
                                    previousItem !== character.id,
                                ),
                              );
                            }}
                            layout="rowCenter"
                            tone="strong"
                            hoverFill="glass"
                            rounded="full"
                            padding="square2"
                            position="absolute"
                            className="top-1 end-1 active:bg-slate-900/25 dark:active:bg-white/25"
                          >
                            <CloseIcon className="w-[18px] h-[18px]" />
                          </Button>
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
                        <Box
                          align="start"
                          justify="start"
                          gap="1"
                          layout={
                            pinnedCharacterLayout === "list" ? "inline" : "row"
                          }
                          className="flex-col"
                        >
                          <Box
                            data-element-id="character-title"
                            tone="strong"
                            textSize="base"
                            weight="semibold"
                            lineClamp="1"
                            className={joinClassNames(
                              "font-inter",
                              pinnedCharacterLayout === "list"
                                ? ""
                                : "text-center self-stretch",
                            )}
                          >
                            {character.title}
                          </Box>
                          <Box
                            data-element-id="character-description"
                            tone="body"
                            textSize="xs"
                            weight="normal"
                            lineClamp="2"
                            textAlign={
                              pinnedCharacterLayout === "list"
                                ? undefined
                                : "center"
                            }
                            className="font-inter"
                          >
                            {character.description}
                          </Box>
                        </Box>
                      </Stack>
                    </Stack>
                  </SortableItem>
                ))}
              </div>
            </SortableContext>
          </SharedDragging>
        </Column>
      </ContainerBox>
    );
  }
  return null;
}
