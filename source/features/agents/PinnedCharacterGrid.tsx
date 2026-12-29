import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.ts";
import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { Dragging, Handle } from "../../shared/ui/Dragging.tsx";
import { arrayMove, SortableContext, rectSortingStrategy } from "@dnd-kit/sortable";
import { SortableItem } from "../../shared/ui/SortableItem.tsx";

import { CloseIcon } from "../../shared/icons/CloseIcon.tsx";

import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";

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
      <div
        className={`flex items-center justify-center absolute rounded-full text-slate-600 dark:text-slate-400 ${isList ? "top-1/2 -translate-y-1/2" : ""} ${isList ? "start-1" : "start-1.5"} ${isList ? "" : "top-1.5"}`}
      >
        <Handle className="w-[18px] h-[18px] shrink-0" />
      </div>
      <AgentsPinnedUnpinButton
        data-element-id="agents-pinned-unpin-button"
        data-element-key={character.id}
        onClick={(event) => {
          event.preventDefault();
          event.stopPropagation();
          removeCharacter(character);
        }}
      >
        <CloseIcon className="w-[18px] h-[18px]" />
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
      <div
        className={`h-full items-center justify-start ${isList ? "flex" : "inline-flex"} ${isList ? "gap-4" : "gap-2"} ${!isList ? "flex-col" : ""}`}
      >
        <PinnedCharacterAvatarSlot isList={isList}>
          <ResolvedImageAndCharacterAvatar
            character={character}
            size={isList ? "size10" : "size16"}
          />
        </PinnedCharacterAvatarSlot>
        <div
          className={`items-start justify-start gap-1 flex-col ${isList ? "inline-flex" : "flex"}`}
        >
          <div
            className={`text-slate-900 dark:text-white text-base font-semibold line-clamp-1 font-inter ${isList ? "" : "text-center"} ${isList ? "" : "self-stretch"}`}
            data-element-id="character-title"
          >
            {character.title}
          </div>
          <div
            data-element-id="character-description"
            className={`text-slate-600 dark:text-slate-400 text-xs font-normal line-clamp-2 font-inter ${isList ? "" : "text-center"}`}
          >
            {character.description}
          </div>
        </div>
      </div>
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

function PinnedCharacterHoverArea({
  isList,
  ...props
}: Omit<ComponentProps<"span">, "isList"> & { isList: boolean }) {
  return (
    <span
      className={`rounded-lg absolute inset-0 transition-colors -z-0 ${joinClassNames(
        "group-hover:bg-slate-900/10 dark:group-hover:bg-white/20",
        isList
          ? "w-[calc(100%+16px)] h-[calc(100%+8px)] -mx-2 -my-1"
          : "w-[calc(100%+16px)] h-[calc(100%+16px)] -m-2",
      )}`}
      {...props}
    />
  );
}

function PinnedCharacterAvatarSlot({
  isList,
  ...props
}: Omit<ComponentProps<"div">, "isList"> & { isList: boolean }) {
  return (
    <div
      className={joinClassNames(
        isList
          ? "flex-shrink-0 flex-col justify-start items-start inline-flex"
          : "shrink basis-0 flex-col justify-start items-start flex",
      )}
      {...props}
    />
  );
}

function PinnedCharacterLayout({
  isList,
  ...props
}: Omit<ComponentProps<"div">, "isList"> & { isList: boolean }) {
  return (
    <div
      className={joinClassNames(
        isList
          ? "w-full grid grid-cols-1 @[641px]:grid-cols-2 gap-4"
          : "grid grid-cols-2 @[641px]:grid-cols-3 @[769px]:grid-cols-4 gap-x-4 gap-y-8 w-full",
      )}
      {...props}
    />
  );
}

function getEditingClass({ isEditing, isList }: { isEditing: boolean; isList: boolean }) {
  if (!isEditing) return "cursor-pointer";
  const frame =
    "hover:bg-slate-900/10 dark:hover:bg-white/20 border border-solid shadow-sm border-slate-200 dark:border-slate-700 cursor-grab";
  return isList ? `${frame} py-[calc(0.5rem-1px)] ps-[29px] pe-7` : `${frame} p-[calc(0.5rem-1px)]`;
}

type SingleCharacterContainerProps = Omit<
  ComponentProps<"div">,
  "isEditing" | "isList" | "tabIndex"
> & {
  isEditing: boolean;
  isList: boolean;
  tabIndex?: any;
};

/** Card of one pinned agent; gets a frame and a grab cursor while the list is being edited. */
function SingleCharacterContainer({ isEditing, isList, ...props }: SingleCharacterContainerProps) {
  return (
    <div
      className={`inline-flex w-full relative rounded-lg h-full group min-h-[76px] ${isList ? "justify-start" : "justify-center"} ${isList ? "" : "items-center"} ${getEditingClass({ isEditing, isList }) ?? ""}`}
      {...props}
    />
  );
}

function AgentsPinnedUnpinButton(props: ButtonProps) {
  return (
    <Button
      className="flex items-center justify-center text-slate-900 dark:text-white hover:bg-slate-900/10 dark:hover:bg-white/20 rounded-full p-0.5 absolute top-1 end-1 active:bg-slate-900/25 dark:active:bg-white/25"
      {...props}
    />
  );
}
