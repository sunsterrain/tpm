import { AgentStoreBulkActions } from "./AgentStoreBulkActions.tsx";
import { AgentStoreResults } from "./AgentStoreResults.tsx";

import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.tsx";

import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.ts";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  sortAgentCategories,
} from "./BuiltInAgentRegistry.ts";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";

import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.tsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.tsx";

interface AgentStoreProps {
  onSelected: (event: string[]) => void;
  installedIDs: (string | undefined)[];
}

export function AgentStore({ onSelected, installedIDs }: AgentStoreProps) {
  const { _: translate } = useLingui();
  const builtInAgents = useMemo(() => getBuiltInAgents(), []);
  const [searchText, setSearchText] = useState("");
  const debouncedValue = useDebouncedValue(searchText, 300);
  const matchingAgents = useMemo(
    () => filterAgentsBySearch(builtInAgents, debouncedValue),
    [debouncedValue, builtInAgents],
  );
  const agentsByCategory = useMemo(() => {
    const countsByCategory = matchingAgents.reduce((accumulator: any, item) => {
      (item.categories || []).forEach((category: any) => {
        let categoryGroup = accumulator.find((group: any) => group.id === category);
        if (!categoryGroup) {
          categoryGroup = {
            id: category,
            title: category,
            data: [],
          };
          accumulator.push(categoryGroup);
        }
        categoryGroup.data.push(item);
      });
      return accumulator;
    }, []);
    return (sortAgentCategories as any)(
      countsByCategory.filter((item: any) => item.data.length > 0),
    );
  }, [matchingAgents]);
  const [selectedAgentIDs, setSelectedAgentIDs] = useState<string[]>([]);
  const [isSelectingMultiple, setIsSelectingMultiple] = useState(false);
  const selectedAgentCount = selectedAgentIDs.length;
  const matchingBuiltInAgents = builtInAgents.filter(
    (builtInAgent) => !installedIDs.includes(builtInAgent.id),
  );
  const hasMatchingAgents = matchingBuiltInAgents.length > 0;
  return (
    <div>
      <div>
        {isSelectingMultiple ? (
          <AgentStoreBulkActions
            selectedAgentIDs={selectedAgentIDs}
            matchingBuiltInAgents={matchingBuiltInAgents}
            setSelectedAgentIDs={setSelectedAgentIDs}
            onSelected={onSelected}
            setIsSelectingMultiple={setIsSelectingMultiple}
            selectedAgentCount={selectedAgentCount}
          />
        ) : (
          <div className="flex justify-between items-center gap-2 flex-wrap">
            {hasMatchingAgents ? (
              <div className="flex items-center justify-center gap-4 whitespace-nowrap">
                <StoreFilterLink
                  data-element-id="agents-store-select-multiple-button"
                  onClick={() => setIsSelectingMultiple(true)}
                >
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="Select multiple agents" />
                </StoreFilterLink>
              </div>
            ) : null}
            <GrayableTextField
              data-element-id="agents-store-search-input"
              type="search"
              className="ms-auto dark:border-white/20 sm:w-auto"
              placeholder={translate("Search agents...")}
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </div>
        )}
        <AgentStoreResults
          searchText={searchText}
          matchingAgents={matchingAgents}
          agentsByCategory={agentsByCategory}
          installedIDs={installedIDs}
          isSelectingMultiple={isSelectingMultiple}
          selectedAgentIDs={selectedAgentIDs}
          setSelectedAgentIDs={setSelectedAgentIDs}
          onSelected={onSelected}
        />
      </div>
    </div>
  );
}
