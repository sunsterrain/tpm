import { AgentCard } from "./AgentCard.tsx";
import { AgentCategoryNavigation } from "./AgentCategoryNavigation.tsx";
import { AgentLayoutSwitch } from "./AgentLayoutSwitch.tsx";
import { LibrarySortSelect } from "../../shared/ui/fields/LibrarySortSelect.tsx";
import { DeleteAgentButton } from "./DeleteAgentButton.tsx";
import { PinAgentButton } from "./PinAgentButton.tsx";

import { FolderSearchIcon } from "../../shared/icons/FolderSearchIcon.tsx";
import { v4 as uuidv4 } from "uuid";
import { cloneValue } from "../../shared/utils/data.ts";

import { sortAgents } from "./BuiltInAgentRegistry.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { EmptyAgentLibrary } from "./EmptyAgentLibrary.tsx";
import { Stack } from "../../shared/ui/Stack.tsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";
import { Row } from "../../shared/ui/Row.tsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.tsx";
import { Box } from "../../shared/ui/Box.tsx";

import { CategoryTabsRow, NoAgentsFoundColumn } from "./StaticCategoryNavigationElements.tsx";
import type { Agent } from "../../shared/types";
import type { Dispatch, SetStateAction } from "react";

interface StaticCategoryNavigationProps {
  mustSignIn: boolean;
  showAgents: boolean;
  filteredAgents: any[];
  handleSelectAgent: (selectedCategory: string) => void;
  selectedCategory: string;
  setCharacterListLayout: (nextStateOrUpdater: string) => void;
  characterListLayout: string;
  characterListSortBy: string | number | string[];
  setCharacterListSortBy: (nextStateOrUpdater: string) => void;
  setEditingCharacter: (character: Agent) => void;
  canUsePremiumAgents: boolean;
  setUserCharacters: (next: any) => void;
  userCharacters: Agent[] | null;
  scheduleSync: () => void;
  onShare: (character: Agent) => void;
  setDeletedCharacterIDs: (
    nextStateOrUpdater: (previousDeletedCharacterIDs: string[]) => string[],
  ) => void;
  deleteAllCharacterVersions: (characterID?: string) => void;
  characterSettings: Record<string, any>;
  setCharacterSettings: (nextStateOrUpdater: Record<string, any> | ((previousState: Record<string, any>) => Record<string, any>)) => void;
  saveCharacter: (character: Agent) => void;
  pinnedCharacterOrder: string[] | null;
  setPinnedCharacterOrder: (
    nextStateOrUpdater: string[] | ((previousState: string[] | null) => string[] | null) | null,
  ) => void;
  onCharacterSelected: (agent: Agent) => void;
  allowEditCreate: boolean;
  debouncedValue: string;
  canAddNew: boolean;
  setShowAddCharacter: Dispatch<SetStateAction<boolean>>;
}

export function StaticCategoryNavigation({
  mustSignIn,
  showAgents,
  filteredAgents,
  handleSelectAgent,
  selectedCategory,
  setCharacterListLayout,
  characterListLayout,
  characterListSortBy,
  setCharacterListSortBy,
  setEditingCharacter,
  canUsePremiumAgents,
  setUserCharacters,
  userCharacters,
  scheduleSync,
  onShare,
  setDeletedCharacterIDs,
  deleteAllCharacterVersions,
  characterSettings,
  setCharacterSettings,
  saveCharacter,
  pinnedCharacterOrder,
  setPinnedCharacterOrder,
  onCharacterSelected,
  allowEditCreate,
  debouncedValue,
  canAddNew,
  setShowAddCharacter,
}: StaticCategoryNavigationProps) {
  const cloneAgent = (agent: Agent) => {
    const clonedAgent = {
      ...cloneValue(agent),
      syncedAt: undefined,
      title: i18n._({
        id: "d3xB1J" /* {originalTitle} (New Copy) */,
        values: { originalTitle: agent.title },
      }),
      id: "a-" + uuidv4(),
      type: "user",
      sourceID: undefined,
    };
    toast.success(i18n._({ id: "jrFXIj" /* Agent cloned successfully */ }));
    setUserCharacters([...(userCharacters || []), clonedAgent]);
    scheduleSync();
  };
  const startChatWithAgent = (agent: Agent) => {
    setTimeout(() => {
      setUserCharacters((previousUserCharacters: Agent[]) =>
        previousUserCharacters.map((previousUserCharacter) =>
          previousUserCharacter.id !== agent.id
            ? previousUserCharacter
            : { ...previousUserCharacter, lastUsedAt: new Date() },
        ),
      );
    }, 1000);
    onCharacterSelected(agent);
  };
  return (
    <CategoryTabsRow>
      {mustSignIn || !showAgents || filteredAgents.length === 0 ? null : (
        <AgentCategoryNavigation
          agentCategories={filteredAgents}
          selectedCategory={selectedCategory}
          onSelect={handleSelectAgent}
        />
      )}
      <Box growWide psLg="48" msLg="5">
        {showAgents ? (
          <ContainerBox px="6">
            {filteredAgents?.length > 0 ? (
              <>
                <Row justify="end" spaceX="4" mb="2">
                  <AgentLayoutSwitch
                    characterListLayout={characterListLayout}
                    setCharacterListLayout={setCharacterListLayout}
                  />
                  <LibrarySortSelect
                    value={characterListSortBy}
                    onSortChange={setCharacterListSortBy}
                  />
                </Row>
                <Stack space="10" spaceMd="12">
                  {filteredAgents.map((category) => (
                    <div
                      className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                      id={category.id}
                      key={category.id}
                    >
                      <Row group mb="4">
                        <Box textSize="2xl" weight="semibold">
                          {category.title}
                        </Box>
                      </Row>
                      <Stack
                        layout="grid"
                        gap="4"
                        columns="1"
                        columnsAt1000={characterListLayout === "list" ? undefined : "3"}
                        columnsAt640={characterListLayout === "list" ? undefined : "2"}
                        columnsAt1400={characterListLayout === "list" ? undefined : "4"}
                      >
                        {sortAgents(category.data, characterListSortBy).map((character) => (
                          <AgentCard
                            character={character}
                            canEdit={allowEditCreate}
                            canUsePremiumAgents={canUsePremiumAgents}
                            onEdit={setEditingCharacter}
                            onClone={cloneAgent}
                            onShare={onShare}
                            onChat={startChatWithAgent}
                            key={character.id}
                          >
                            {character.type !== "org-system" ? (
                              <DeleteAgentButton
                                character={character}
                                setUserCharacters={setUserCharacters}
                                setDeletedCharacterIDs={setDeletedCharacterIDs}
                                scheduleSync={scheduleSync}
                                deleteAllCharacterVersions={deleteAllCharacterVersions}
                              />
                            ) : null}
                            <PinAgentButton
                              character={character}
                              characterSettings={characterSettings}
                              setCharacterSettings={setCharacterSettings}
                              handleUpdate={saveCharacter}
                              pinnedCharacterOrder={pinnedCharacterOrder}
                              setPinnedCharacterOrder={setPinnedCharacterOrder}
                            />
                          </AgentCard>
                        ))}
                      </Stack>
                    </div>
                  ))}
                </Stack>
              </>
            ) : null}
          </ContainerBox>
        ) : null}
      </Box>
      {showAgents && filteredAgents?.length === 0 ? (
        <NoAgentsFoundColumn>
          {debouncedValue ? (
            <>
              <FolderSearchIcon size="10" tone="gray-400" />
              <Trans
                id="ypvWKm"
                /* No AI agents found for "{debouncedSearch}" */ values={{
                  debouncedSearch: debouncedValue,
                }}
              />
            </>
          ) : (
            <CenteredRow minHeight="70vh" py="8">
              <EmptyAgentLibrary
                canAddNew={canAddNew}
                onCreateClick={() => setShowAddCharacter(true)}
              />
            </CenteredRow>
          )}
        </NoAgentsFoundColumn>
      ) : null}
    </CategoryTabsRow>
  );
}
