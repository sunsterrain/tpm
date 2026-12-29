import { type ButtonProps, Button } from "../../shared/ui/Button.tsx";
import { type ComponentProps, type MouseEventHandler, useEffect, useMemo, useState } from "react";

import { PinnedCharacterGrid } from "./PinnedCharacterGrid.tsx";

import { LayoutSwitcherOptionButton } from "../chat/conversation/LayoutSwitcherOptionButton.tsx";
import {
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
} from "./agentPreferences.ts";

import { DEFAULT_CONTENT_WIDTH } from "../../shared/constants/ApplicationConstants.ts";
import { isAgentPinned } from "./agents.ts";
import { useUserCharacters } from "./useUserCharacters.ts";
import { Trans } from "@lingui/react";

import sortBy from "lodash/sortBy";

import { PinnedAgentsLink } from "./ui/PinnedAgentsLink.tsx";

import type { Agent } from "../../shared/types";

interface PinnedCharactersProps {
  systemCharacters?: Agent[];
  onCharacterSelected: (event: Agent) => void;
  onOpen: MouseEventHandler<HTMLButtonElement>;
  allowOpen: boolean;
  showDefaultCharacters: boolean;
}

export function PinnedCharacters({
  systemCharacters = [],
  onCharacterSelected,
  onOpen,
  allowOpen,
  showDefaultCharacters,
}: PinnedCharactersProps) {
  const [userCharacters, setUserCharacters] = useUserCharacters(null);
  const [characterSettings, setCharacterSettings] = useCharacterSettings({});
  const [pinnedCharacterLayout, setPinnedCharacterLayout] = usePinnedCharacterLayout("list");
  const [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftOrder, setDraftOrder] = useState<string[] | null>([]);
  const [removedIDs, setRemovedIDs] = useState<Record<string, any>>({});
  const characterCount =
    (
      useMemo(
        () =>
          showDefaultCharacters
            ? userCharacters
            : (userCharacters || []).filter((userCharacter) => userCharacter.type !== "system"),
        [showDefaultCharacters, userCharacters],
      ) || []
    ).length + (systemCharacters || []).length;
  const allCharacters = useMemo(
    () =>
      [...(userCharacters || []), ...(systemCharacters || [])].filter(Boolean).filter((character) =>
        isAgentPinned({
          character,
          characterSettings,
        }),
      ),
    [userCharacters, systemCharacters, characterSettings],
  );
  const displayedOrder = isEditing ? draftOrder : pinnedCharacterOrder;
  const visibleCharacters = isEditing
    ? allCharacters.filter((character) => !removedIDs[character.id])
    : allCharacters;
  const sortedCharacters = sortBy(visibleCharacters, function (character: Agent) {
    const index = displayedOrder?.indexOf(character.id!);
    return index !== -1 ? index : displayedOrder!.length;
  });
  useEffect(() => {
    if (userCharacters && !(pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder))) {
      setPinnedCharacterOrder(sortedCharacters.map((character: Agent) => character.id));
    }
  }, [userCharacters]);
  const selectCharacter = (character: Agent) => {
    onCharacterSelected(character);
  };
  if (allCharacters.length) {
    return (
      <div
        data-element-id="pinned-characters-container"
        className="@container mx-auto antialiased mb-4"
        style={{
          maxWidth: DEFAULT_CONTENT_WIDTH,
        }}
      >
        <div className="flex flex-col items-center justify-center gap-y-4 pt-8">
          <div
            data-element-id="pinned-characters-header"
            className={`inline-flex justify-between w-full ${isEditing ? "" : "items-center"}`}
          >
            <PinnedCharactersHeading isEditing={isEditing}>
              <div className="flex items-center text-base font-semibold whitespace-nowrap md:text-lg leading-7 font-inter">
                <Trans id="Your AI agents" />
              </div>
              {isEditing ? (
                <div className="text-slate-600 dark:text-slate-400 text-xs leading-4">
                  <Trans id="Tips: Drag to reorder your current AI agents" />
                </div>
              ) : null}
              {allowOpen && !isEditing ? (
                <LayoutSwitcherOptionButton
                  onLayoutChange={setPinnedCharacterLayout}
                  defaultLayout={pinnedCharacterLayout}
                  className="opacity-100 group-hover:opacity-100 sm:opacity-0"
                />
              ) : null}
            </PinnedCharactersHeading>
            {allowOpen ? (
              isEditing ? (
                <div className="flex gap-x-2">
                  <AgentsPinnedCancelButton
                    data-element-id="agents-pinned-cancel-button"
                    onClick={() => {
                      setDraftOrder(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(false);
                    }}
                  >
                    <Trans id="Cancel" />
                  </AgentsPinnedCancelButton>
                  <AgentsPinnedSaveButton
                    data-element-id="agents-pinned-save-button"
                    onClick={() => {
                      setPinnedCharacterOrder(draftOrder);
                      const updatedSettings = {
                        ...characterSettings,
                      };
                      new Set([
                        ...(systemCharacters || []).map((systemCharacter) => systemCharacter.id),
                        ...Object.keys(characterSettings),
                      ]).forEach((item) => {
                        if (removedIDs[item]) {
                          updatedSettings[item] = {
                            ...updatedSettings[item],
                            pinned: false,
                          };
                        }
                      });
                      setCharacterSettings(updatedSettings);
                      setUserCharacters((previousUserCharacters) =>
                        (previousUserCharacters || []).map((previousUserCharacter: any) =>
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
                    <Trans id="Save" />
                  </AgentsPinnedSaveButton>
                </div>
              ) : (
                <div className="flex items-center h-6 justify-start gap-4">
                  <PinnedAgentsLink
                    data-element-id="agents-pinned-edit-button"
                    onClick={() => {
                      setDraftOrder(pinnedCharacterOrder);
                      setRemovedIDs({});
                      setIsEditing(true);
                    }}
                  >
                    <Trans id="Edit" />
                  </PinnedAgentsLink>
                  <div className="bg-slate-200 h-6 w-[1px] dark:bg-slate-700" />
                  <PinnedAgentsLink
                    data-element-id="agents-pinned-view-all-button"
                    onClick={onOpen}
                  >
                    <Trans
                      id="View all ({count})"
                      values={{
                        count: characterCount,
                      }}
                    />
                  </PinnedAgentsLink>
                </div>
              )
            ) : null}
          </div>
          <PinnedCharacterGrid
            sortedCharacters={sortedCharacters}
            setDraftOrder={setDraftOrder}
            isEditing={isEditing}
            pinnedCharacterLayout={pinnedCharacterLayout}
            selectCharacter={selectCharacter}
            allowOpen={allowOpen}
            setRemovedIDs={setRemovedIDs}
          />
        </div>
      </div>
    );
  }
  return null;
}

function AgentsPinnedCancelButton(props: ButtonProps) {
  return (
    <Button
      variant="menu"
      className="rounded-lg font-semibold flex items-center text-sm focus-visible:outline-offset-2 h-9 focus-visible:outline-slate-600 leading-5 px-3.5 dark:outline-slate-400"
      {...props}
    />
  );
}

function AgentsPinnedSaveButton(props: ButtonProps) {
  return (
    <Button
      variant="blue"
      className="flex items-center rounded-lg font-semibold text-sm focus-visible:outline-offset-2 h-9 leading-5 px-3.5"
      {...props}
    />
  );
}

type PinnedCharactersHeadingProps = Omit<ComponentProps<"div">, "isEditing"> & {
  isEditing: boolean;
};

function PinnedCharactersHeading({ isEditing, ...props }: PinnedCharactersHeadingProps) {
  return (
    <div
      className={`flex group ${isEditing ? "flex-col space-y-0.5 items-start" : "items-center gap-2 sm:gap-4"}`}
      {...props}
    />
  );
}
