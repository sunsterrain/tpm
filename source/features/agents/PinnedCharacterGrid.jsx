import { Dragging, Handle } from "../../shared/ui/Dragging.jsx";
import { arrayMove, SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { SortableItem } from "../../shared/ui/SortableItem.jsx";
import {
  SingleCharacterContainer,
  AgentsPinnedUnpinButton,
  PinnedCharacterList,
  CharacterTitle,
} from "./PinnedCharactersElements.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.jsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.jsx";

export function PinnedCharacterGrid({
  sortedCharacters,
  setDraftOrder,
  isEditing,
  pinnedCharacterLayout,
  selectCharacter,
  allowOpen,
  setRemovedIDs,
}) {
  return (
    <Dragging
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id) {
          const characterIDs = sortedCharacters.map((character) => character.id);
          const draggedIndex = characterIDs.indexOf(active.id);
          const targetIndex = characterIDs.indexOf(over.id);
          setDraftOrder(arrayMove(characterIDs, draggedIndex, targetIndex));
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
                    selectCharacter(character);
                  }
                }}
                onClick={() => {
                  if (!isEditing) {
                    selectCharacter(character);
                  }
                }}
                justify={pinnedCharacterLayout === "list" ? "start" : "center"}
                align={pinnedCharacterLayout === "list" ? undefined : "center"}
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
                          previousItems.filter((previousItem) => previousItem !== character.id),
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
                    pinnedCharacterLayout === "list" ? "flex gap-4" : "inline-flex flex-col gap-2"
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
                      size={pinnedCharacterLayout === "list" ? "size10" : "size16"}
                    />
                  </div>
                  <PinnedCharacterList layout={pinnedCharacterLayout === "list" ? "inline" : "row"}>
                    <CharacterTitle
                      data-element-id="character-title"
                      className={joinClassNames(
                        "font-inter",
                        pinnedCharacterLayout === "list" ? "" : "text-center self-stretch",
                      )}
                    >
                      {character.title}
                    </CharacterTitle>
                    <TwoLineDescription
                      data-element-id="character-description"
                      tone="body"
                      textAlign={pinnedCharacterLayout === "list" ? undefined : "center"}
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
  );
}
