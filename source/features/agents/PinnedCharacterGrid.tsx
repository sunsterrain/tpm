import type { Dispatch, SetStateAction } from "react";
import { PinnedCharacterLayout } from "./PinnedCharacterGridElements.tsx";
import { PinnedCharacterAvatarSlot } from "./PinnedCharacterGridElements.tsx";
import { PinnedCharacterHoverArea } from "./PinnedCharacterGridElements.tsx";
import { Dragging, Handle } from "../../shared/ui/Dragging.tsx";
import { arrayMove, SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { SortableItem } from "../../shared/ui/SortableItem.tsx";
import {
  SingleCharacterContainer,
  AgentsPinnedUnpinButton,
  PinnedCharacterList,
  CharacterTitle,
} from "./PinnedCharactersElements.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import { TwoLineDescription } from "../../shared/ui/layout/TwoLineDescription.tsx";
import type { Agent } from "../../shared/types";

interface PinnedCharacterEditControlsProps {
  character: Agent;
  isList: boolean;
  removeCharacter: (character: Agent) => void;
}

// Drag handle and unpin button, shown while rearranging
function PinnedCharacterEditControls({
  character,
  isList,
  removeCharacter,
}: PinnedCharacterEditControlsProps) {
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

interface PinnedCharacterCardProps {
  character: Agent;
  isList: boolean;
  isEditing: boolean;
  allowOpen: boolean;
  selectCharacter: (character: Agent) => void;
  removeCharacter: (character: Agent) => void;
}

function PinnedCharacterCard({
  character,
  isList,
  isEditing,
  allowOpen,
  selectCharacter,
  removeCharacter,
}: PinnedCharacterCardProps) {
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

interface PinnedCharacterGridProps {
  sortedCharacters: (string | number | { id: string | number })[];
  setDraftOrder: Dispatch<SetStateAction<string[] | null>>;
  isEditing: boolean;
  pinnedCharacterLayout: string;
  selectCharacter: (character: Agent) => void;
  allowOpen: boolean;
  setRemovedIDs: (value: (previousRecord: any) => any) => void;
}

export function PinnedCharacterGrid({
  sortedCharacters,
  setDraftOrder,
  isEditing,
  pinnedCharacterLayout,
  selectCharacter,
  allowOpen,
  setRemovedIDs,
}: PinnedCharacterGridProps) {
  const isList = pinnedCharacterLayout === "list";
  const removeCharacter = (character: Agent) => {
    setRemovedIDs((previousRecord) => ({
      ...previousRecord,
      [character.id]: true,
    }));
    setDraftOrder((previousItems: any) =>
      previousItems.filter((previousItem: any) => previousItem !== character.id),
    );
  };
  return (
    <Dragging
      onDragEnd={({ active, over }) => {
        if (over && active.id !== over.id) {
          const characterIDs = sortedCharacters.map((character: any) => character.id);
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
          {sortedCharacters.map((character: any) => (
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
