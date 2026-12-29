import { PinnedCharactersHeading } from "./PinnedCharactersElements.tsx";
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

import { useEffect, useMemo, useState } from "react";
import sortBy from "lodash/sortBy";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";

import { Row } from "../../shared/ui/Row.tsx";

import { Box } from "../../shared/ui/Box.tsx";
import { PinnedAgentsLink } from "./ui/PinnedAgentsLink.tsx";

import {
  AgentsPinnedCancelButton,
  AgentsPinnedSaveButton,
  YourAiAgentsColumn,
  YourAiAgentsSection,
} from "./PinnedCharactersElements.tsx";
import type { Agent } from "../../shared/types";
import type { MouseEventHandler } from "react";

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
            <PinnedCharactersHeading isEditing={isEditing}>
              <YourAiAgentsSection>
                <Trans id="NTiTcj" /* Your AI agents */ />
              </YourAiAgentsSection>
              {isEditing ? (
                <Box tone="body" textSize="xs" leading="4">
                  <Trans id="CjQccY" /* Tips: Drag to reorder your current AI agents */ />
                </Box>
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
                    <Trans id="tfDRzk" /* Save */ />
                  </AgentsPinnedSaveButton>
                </Row>
              ) : (
                <Row h="6" justify="start" gap="4">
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
                  <Box fill="slatePlain" h="6" w="1px" className="dark:bg-slate-700" />
                  <PinnedAgentsLink
                    data-element-id="agents-pinned-view-all-button"
                    onClick={onOpen}
                  >
                    <Trans
                      id="nDMP_Q"
                      /* View all ({count}) */ values={{
                        count: characterCount,
                      }}
                    />
                  </PinnedAgentsLink>
                </Row>
              )
            ) : null}
          </Stack>
          <PinnedCharacterGrid
            sortedCharacters={sortedCharacters}
            setDraftOrder={setDraftOrder}
            isEditing={isEditing}
            pinnedCharacterLayout={pinnedCharacterLayout}
            selectCharacter={selectCharacter}
            allowOpen={allowOpen}
            setRemovedIDs={setRemovedIDs}
          />
        </YourAiAgentsColumn>
      </ContainerBox>
    );
  }
  return null;
}
