import { PinnedCharacterGrid } from "./PinnedCharacterGrid.jsx";

import { LayoutSwitcherOptionButton } from "../chat/conversation/LayoutSwitcherOptionButton.jsx";
import {
  useCharacterSettings,
  usePinnedCharacterLayout,
  usePinnedCharacterOrder,
} from "./agentPreferences.js";

import { DEFAULT_CONTENT_WIDTH } from "../../shared/constants/ApplicationConstants.js";
import { isAgentPinned } from "./agents.js";
import { useUserCharacters } from "./useUserCharacters.js";
import { Trans } from "@lingui/react";

import { useEffect, useMemo, useState } from "react";
import sortBy from "lodash/sortBy";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";

import { Row } from "../../shared/ui/Row.jsx";

import { joinClassNames } from "../../shared/utils/joinClassNames.js";
import { Box } from "../../shared/ui/Box.jsx";
import { PinnedAgentsLink } from "./ui/PinnedAgentsLink.jsx";

import {
  AgentsPinnedCancelButton,
  AgentsPinnedSaveButton,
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
  const [pinnedCharacterLayout, setPinnedCharacterLayout] = usePinnedCharacterLayout("list");
  const [pinnedCharacterOrder, setPinnedCharacterOrder] = usePinnedCharacterOrder(null);
  const [isEditing, setIsEditing] = useState(false);
  const [draftOrder, setDraftOrder] = useState([]);
  const [removedIDs, setRemovedIDs] = useState({});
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
  const sortedCharacters = sortBy(visibleCharacters, function (character) {
    const index = displayedOrder?.indexOf(character.id);
    return index !== -1 ? index : displayedOrder.length;
  });
  useEffect(() => {
    if (userCharacters && !(pinnedCharacterOrder && Array.isArray(pinnedCharacterOrder))) {
      setPinnedCharacterOrder(sortedCharacters.map((character) => character.id));
    }
  }, [userCharacters]);
  const selectCharacter = (character) => {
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
                isEditing ? "flex-col space-y-0.5 items-start" : "items-center gap-2 sm:gap-4",
              )}
              align="none"
            >
              <YourAiAgentsSection>
                <Trans id="NTiTcj" /* Your AI agents */ />
              </YourAiAgentsSection>
              {isEditing ? (
                <Box tone="body" textSize="xs" className="leading-4">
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
                        (previousUserCharacters || []).map((previousUserCharacter) =>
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
