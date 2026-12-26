import { AgentStoreBulkActions } from "./AgentStoreBulkActions.jsx";
import { AgentStoreResults } from "./AgentStoreResults.jsx";

import { ChecklistIcon } from "../../shared/icons/ChecklistIcon.jsx";

import { useDebouncedValue } from "../../shared/hooks/InteractionHooks.js";
import {
  getBuiltInAgents,
  filterAgentsBySearch,
  sortAgentCategories,
} from "./BuiltInAgentRegistry.js";
import { useLingui, Trans } from "@lingui/react";
import { useMemo, useState } from "react";

import { CenteredRow } from "../../shared/ui/CenteredRow.jsx";

import { SplitRow } from "../../shared/ui/SplitRow.jsx";

import { GrayableTextField } from "../../shared/ui/fields/GrayableTextField.jsx";
import { StoreFilterLink } from "../../shared/ui/buttons/StoreFilterLink.jsx";

export function AgentStore({ onSelected, installedIDs }) {
  const { _ } = useLingui();
  const builtInAgents = useMemo(() => getBuiltInAgents(), []);
  const [searchText, setSearchText] = useState("");
  const debouncedValue = useDebouncedValue(searchText, 300);
  const matchingAgents = useMemo(
    () => filterAgentsBySearch(builtInAgents, debouncedValue),
    [debouncedValue, builtInAgents],
  );
  const agentsByCategory = useMemo(() => {
    const countsByCategory = matchingAgents.reduce((accumulator, item) => {
      (item.categories || []).forEach((category) => {
        let categoryGroup = accumulator.find((group) => group.id === category);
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
    return sortAgentCategories(countsByCategory.filter((item) => item.data.length > 0));
  }, [matchingAgents]);
  const [selectedAgentIDs, setSelectedAgentIDs] = useState([]);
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
                  <ChecklistIcon className="w-4 h-4" />
                  <Trans id="pvt8IL" /* Select multiple agents */ />
                </StoreFilterLink>
              </CenteredRow>
            ) : null}
            <GrayableTextField
              data-element-id="agents-store-search-input"
              type="search"
              ms="auto"
              className="dark:border-white/20 sm:w-auto"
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
