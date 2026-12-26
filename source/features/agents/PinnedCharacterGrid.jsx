import { PinnedCharacterLayout } from "./PinnedCharacterGridElements.jsx";
import { PinnedCharacterAvatarSlot } from "./PinnedCharacterGridElements.jsx";
import { PinnedCharacterHoverArea } from "./PinnedCharacterGridElements.jsx";
import { Dragging, Handle } from "../../shared/ui/Dragging.jsx";
import { arrayMove, SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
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

// Drag handle and unpin button, shown while rearranging
function PinnedCharacterEditControls({ character, isList, removeCharacter }) {
  return (
    <>
      <CenteredRow
        position="absolute"
        rounded="full"
        tone="body"
        insetTo={isList ? "middle" : undefined}
        start={isList ? "1" : "1.5"}
        top={isList ? undefined : "1.5"}
      >
        <Handle className="w-[18px] h-[18px] shrink-0" />
      </CenteredRow>
      <AgentsPinnedUnpinButton
        data-element-id="agents-pinned-unpin-button"
        data-element-key={character.id}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          removeCharacter(character);
        }}
      >
        <CloseIcon size="18px" />
      </AgentsPinnedUnpinButton>
    </>
  );
}

function PinnedCharacterCard({
  character,
  isList,
  isEditing,
  allowOpen,
  selectCharacter,
  removeCharacter,
}) {
  return (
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
      isList={isList}
      isEditing={isEditing}
    >
      {isEditing ? null : <PinnedCharacterHoverArea isList={isList} />}
      {allowOpen && isEditing ? (
        <PinnedCharacterEditControls
          character={character}
          isList={isList}
          removeCharacter={removeCharacter}
        />
      ) : null}
      <Stack
        fullHeight
        align="center"
        justify="start"
        layout={isList ? "row" : "inline"}
        gap={isList ? "4" : "2"}
        column={!isList}
      >
        <PinnedCharacterAvatarSlot isList={isList}>
          <ResolvedImageAndCharacterAvatar
            character={character}
            size={isList ? "size10" : "size16"}
          />
        </PinnedCharacterAvatarSlot>
        <PinnedCharacterList layout={isList ? "inline" : "row"}>
          <CharacterTitle
            data-element-id="character-title"
            textAlign={isList ? undefined : "center"}
            alignSelf={isList ? undefined : "stretch"}
            className="font-inter"
          >
            {character.title}
          </CharacterTitle>
          <TwoLineDescription
            data-element-id="character-description"
            tone="body"
            textAlign={isList ? undefined : "center"}
            className="font-inter"
          >
            {character.description}
          </TwoLineDescription>
        </PinnedCharacterList>
      </Stack>
    </SingleCharacterContainer>
  );
}

export function PinnedCharacterGrid({
  sortedCharacters,
  setDraftOrder,
  isEditing,
  pinnedCharacterLayout,
  selectCharacter,
  allowOpen,
  setRemovedIDs,
}) {
  const isList = pinnedCharacterLayout === "list";
  const removeCharacter = (character) => {
    setRemovedIDs((previousRecord) => ({
      ...previousRecord,
      [character.id]: true,
    }));
    setDraftOrder((previousItems) =>
      previousItems.filter((previousItem) => previousItem !== character.id),
    );
  };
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
        <PinnedCharacterLayout data-element-id="pinned-characters-list" isList={isList}>
          {sortedCharacters.map((character) => (
            <SortableItem id={character.id} key={character.id}>
              <PinnedCharacterCard
                character={character}
                isList={isList}
                isEditing={isEditing}
                allowOpen={allowOpen}
                selectCharacter={selectCharacter}
                removeCharacter={removeCharacter}
              />
            </SortableItem>
          ))}
        </PinnedCharacterLayout>
      </SortableContext>
    </Dragging>
  );
}
