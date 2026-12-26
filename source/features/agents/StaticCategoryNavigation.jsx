import { AgentCard } from "./AgentCard.jsx";
import { AgentCategoryNavigation } from "./AgentCategoryNavigation.jsx";
import { AgentLayoutSwitch } from "./AgentLayoutSwitch.jsx";
import { LibrarySortSelect } from "../../shared/ui/fields/LibrarySortSelect.jsx";
import { DeleteAgentButton } from "./DeleteAgentButton.jsx";
import { PinAgentButton } from "./PinAgentButton.jsx";

import { FolderSearchIcon } from "../../shared/icons/FolderSearchIcon.jsx";
import { v4 as uuidv4 } from "uuid";
import { cloneValue } from "../../shared/utils/data.js";

import { sortAgents } from "./BuiltInAgentRegistry.js";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { EmptyAgentLibrary } from "./EmptyAgentLibrary.jsx";
import { Stack } from "../../shared/ui/Stack.jsx";
import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";
import { Row } from "../../shared/ui/Row.jsx";
import { ContainerBox } from "../../shared/ui/ContainerBox.jsx";
import { Box } from "../../shared/ui/Box.jsx";

import { CategoryTabsRow, NoAgentsFoundColumn } from "./StaticCategoryNavigationElements.jsx";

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
}) {
  const cloneAgent = (agent) => {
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
  const startChatWithAgent = (agent) => {
    setTimeout(() => {
      setUserCharacters((previousUserCharacters) =>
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
      <div className="flex-grow lg:ps-48 lg:ms-5">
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
                        className={
                          characterListLayout === "list"
                            ? ""
                            : "@[640px]:grid-cols-2 @[1000px]:grid-cols-3 @[1400px]:grid-cols-4"
                        }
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
      </div>
      {showAgents && filteredAgents?.length === 0 ? (
        <NoAgentsFoundColumn>
          {debouncedValue ? (
            <>
              <FolderSearchIcon className="h-10 w-10 text-gray-400" />
              <Trans
                id="ypvWKm"
                /* No AI agents found for "{debouncedSearch}" */ values={{
                  debouncedSearch: debouncedValue,
                }}
              />
            </>
          ) : (
            <CenteredRow className="min-h-[70vh]" py="8">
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
