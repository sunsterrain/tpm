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

import { CenteredRow } from "../../shared/ui/CenteredRow.tsx";

import { SplitRow } from "../../shared/ui/SplitRow.tsx";

import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.tsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.tsx";

interface AgentStoreProps {
  onSelected: (event: string[]) => void;
  installedIDs: (string | undefined)[];
}

export function AgentStore({ onSelected, installedIDs }: AgentStoreProps) {
  const { _ } = useLingui();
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
          <SplitRow gap="2" wrapItems>
            {hasMatchingAgents ? (
              <CenteredRow gap="4" nowrap>
                <StoreFilterLink
                  data-element-id="agents-store-select-multiple-button"
                  onClick={() => setIsSelectingMultiple(true)}
                >
                  <ChecklistIcon size="4" />
                  <Trans id="pvt8IL" /* Select multiple agents */ />
                </StoreFilterLink>
              </CenteredRow>
            ) : null}
            <GrayableTextField
              data-element-id="agents-store-search-input"
              type="search"
              ms="auto"
              lineColor="dark white/20"
              wSm="auto"
              placeholder={_({
                id: "NQ-qi8" /* Search agents... */,
              })}
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
            />
          </SplitRow>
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
