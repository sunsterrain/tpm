import type { Dispatch, SetStateAction } from "react";
import { tooltip } from "../../shared/ui/tooltip.ts";

import { Trans, useLingui } from "@lingui/react";

import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";

import { CheckIcon } from "../../shared/icons/CheckIcon.tsx";
import { LabeledCheckbox } from "../../shared/ui/LabeledCheckbox.tsx";
import { ActionButton } from "../../shared/ui/ActionButton.tsx";
import { PlusIcon } from "../../shared/icons/PlusIcon.tsx";
import type { Agent } from "../../shared/types";
import { toggleInList } from "../../shared/utils/toggleSelection.ts";

interface AgentStoreResultsProps {
  searchText: string;
  matchingAgents: Agent[] | Record<string, any>[];
  agentsByCategory: any[];
  installedIDs: (string | undefined)[];
  isSelectingMultiple: boolean;
  selectedAgentIDs: string[];
  setSelectedAgentIDs: Dispatch<SetStateAction<string[]>>;
  onSelected: (event: string[]) => void;
}

export function AgentStoreResults({
  searchText,
  matchingAgents,
  agentsByCategory,
  installedIDs,
  isSelectingMultiple,
  selectedAgentIDs,
  setSelectedAgentIDs,
  onSelected,
}: AgentStoreResultsProps) {
  const { _: translate } = useLingui();
  return (
    <div className="@container overflow-auto my-2">
      {searchText && matchingAgents.length === 0 ? (
        <div className="text-center text-gray-500">
          <Trans id="No agents found" />
        </div>
      ) : null}
      <div className="my-4 space-y-8">
        {agentsByCategory.map((item) => (
          <div className="scroll-mt-32 md:scroll-mt-[7.3rem]" id={item.id} key={item.id}>
            <div className="text-2xl font-semibold mb-4">{item.title}</div>
            <div className="grid grid-cols-1 @[750px]:grid-cols-2 @[1000px]:grid-cols-3 @[1500px]:grid-cols-4 gap-4">
              {item.data.map((character: Agent) => (
                <div
                  className="border-slate-200 dark:border-slate-700 hover:bg-slate-900/10 dark:hover:bg-white/20 rounded-xl border group"
                  key={character.id}
                >
                  <div className="flex justify-between items-center overflow-hidden">
                    <div className="flex items-center p-4 justify-start gap-2 w-full">
                      <div className="flex-shrink-0">
                        <ResolvedImageAndCharacterAvatar character={character} size="medium" />
                      </div>
                      <div className="w-full">
                        <div className="flex items-center justify-start gap-1 flex-wrap">
                          <div className="font-semibold">{character.title}</div>
                        </div>
                        <div className="font-normal text-xs text-gray-500 line-clamp-2 mt-1">
                          {character.description}
                        </div>
                      </div>
                    </div>
                    <div className="p-4">
                      {installedIDs.includes(character.id) ? (
                        <div className="flex items-center justify-center gap-2 text-sm">
                          <CheckIcon className="text-green-500" />
                        </div>
                      ) : isSelectingMultiple ? (
                        <LabeledCheckbox
                          data-element-id="agents-store-agent-checkbox"
                          data-element-key={character.id}
                          checked={selectedAgentIDs.includes(character.id)}
                          onChange={() => {
                            setSelectedAgentIDs((previousItems) =>
                              toggleInList(previousItems, character.id),
                            );
                          }}
                        />
                      ) : (
                        <ActionButton
                          data-element-id="agents-store-agent-install-button"
                          data-element-key={character.id}
                          onClick={() => {
                            onSelected([character.id]);
                            setSelectedAgentIDs([]);
                          }}
                          {...tooltip(translate("Install"))}
                          variant="success"
                          className="gap-2"
                          padding="compact"
                        >
                          <PlusIcon />
                        </ActionButton>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
