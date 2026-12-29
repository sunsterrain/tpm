import type { ComponentProps, Dispatch, SetStateAction } from "react";

import { AgentCard } from "./AgentCard.tsx";
import { AgentCategoryNavigation } from "./AgentCategoryNavigation.tsx";
import { AgentLayoutSwitch } from "./AgentLayoutSwitch.tsx";
import { LibrarySortSelect } from "../../shared/ui/fields/LibrarySortSelect.tsx";
import { DeleteAgentButton } from "./DeleteAgentButton.tsx";
import { PinAgentButton } from "./PinAgentButton.tsx";

import { FolderSearchIcon } from "../../shared/icons/FolderSearchIcon.tsx";
import { v4 as uuidv4 } from "uuid";

import { sortAgents } from "./BuiltInAgentRegistry.ts";
import { Trans } from "@lingui/react";
import { i18n } from "@lingui/core";
import { toast } from "react-hot-toast";
import { EmptyAgentLibrary } from "./EmptyAgentLibrary.tsx";

import type { Agent } from "../../shared/types";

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
  setCharacterSettings: (
    nextStateOrUpdater:
      | Record<string, any>
      | ((previousState: Record<string, any>) => Record<string, any>),
  ) => void;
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
      ...structuredClone(agent),
      syncedAt: undefined,
      title: i18n._("{originalTitle} (New Copy)", { originalTitle: agent.title }),
      id: "a-" + uuidv4(),
      type: "user",
      sourceID: undefined,
    };
    toast.success(i18n._("Agent cloned successfully"));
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
    <div className="flex relative w-full pt-2 pb-8">
      {mustSignIn || !showAgents || filteredAgents.length === 0 ? null : (
        <AgentCategoryNavigation
          agentCategories={filteredAgents}
          selectedCategory={selectedCategory}
          onSelect={handleSelectAgent}
        />
      )}
      <div className="flex-grow lg:ps-48 lg:ms-5">
        {showAgents ? (
          <div className="@container px-6">
            {filteredAgents?.length > 0 ? (
              <>
                <div className="flex items-center justify-end space-x-4 mb-2">
                  <AgentLayoutSwitch
                    characterListLayout={characterListLayout}
                    setCharacterListLayout={setCharacterListLayout}
                  />
                  <LibrarySortSelect
                    value={characterListSortBy}
                    onSortChange={setCharacterListSortBy}
                  />
                </div>
                <div className="space-y-10 md:space-y-12">
                  {filteredAgents.map((category) => (
                    <div
                      className="scroll-mt-32 md:scroll-mt-[7.3rem]"
                      id={category.id}
                      key={category.id}
                    >
                      <div className="flex items-center group mb-4">
                        <div className="text-2xl font-semibold">{category.title}</div>
                      </div>
                      <div
                        className={`grid gap-4 grid-cols-1 ${characterListLayout === "list" ? "" : "@[1000px]:grid-cols-3"} ${characterListLayout === "list" ? "" : "@[640px]:grid-cols-2"} ${characterListLayout === "list" ? "" : "@[1400px]:grid-cols-4"}`}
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
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : null}
          </div>
        ) : null}
      </div>
      {showAgents && filteredAgents?.length === 0 ? (
        <NoAgentsFoundColumn>
          {debouncedValue ? (
            <>
              <FolderSearchIcon className="w-10 h-10 text-gray-400" />
              <Trans
                id={'No AI agents found for "{debouncedSearch}"'}
                values={{
                  debouncedSearch: debouncedValue,
                }}
              />
            </>
          ) : (
            <div className="flex items-center justify-center min-h-[70vh] py-8">
              <EmptyAgentLibrary
                canAddNew={canAddNew}
                onCreateClick={() => setShowAddCharacter(true)}
              />
            </div>
          )}
        </NoAgentsFoundColumn>
      ) : null}
    </div>
  );
}

function NoAgentsFoundColumn(props: ComponentProps<"div">) {
  return (
    <div
      className="flex flex-col -ms-[50%] pt-10 w-full mx-auto items-center justify-center gap-2 text-gray-600 dark:text-gray-300"
      {...props}
    />
  );
}
