import { i18n } from "@lingui/core";
import { Trans } from "@lingui/react";
import { SearchEmptyNote } from "../../shared/ui/layout/SearchEmptyNote.tsx";
import { SearchableSelector } from "../../shared/ui/menus/SearchableSelector.tsx";
import { ResolvedImageAndCharacterAvatar } from "../attachments/ResolvedImageAndCharacterAvatar.tsx";
import type { Agent } from "../../shared/types";

const ELEMENT_IDS = {
  root: "agent-select",
  button: "agent-select-button",
  input: "agent-search-input",
  list: "agent-select-options",
  option: "agents-picker-option",
};

function filterAgents(agents: Agent[], query: string) {
  if (query === "") return agents;
  return agents.filter((agent) => agent?.title?.toLowerCase().includes(query.toLowerCase()));
}

// The "no agent" choice has an empty id and is shown in italics
const isNoAgent = (agent: Agent) => agent?.id === "";

interface AgentSelectorProps {
  allAgents: Agent[];
  selectedAgentID: string;
  setSelectedAgentID: (id: string) => void;
  disabled: boolean;
  size: "small";
}

/** Searchable field for choosing one agent. */
export function AgentSelector({
  allAgents,
  selectedAgentID,
  setSelectedAgentID,
  disabled,
  size,
}: AgentSelectorProps) {
  const selectedAgent = allAgents.find((agent) => agent.id === selectedAgentID) || allAgents[0];
  return (
    <SearchableSelector
      elementIDs={ELEMENT_IDS}
      options={allAgents}
      selectedOption={selectedAgent}
      onSelect={(agent) => setSelectedAgentID(agent.id)}
      filterOptions={filterAgents}
      renderIcon={(agent) => <ResolvedImageAndCharacterAvatar character={agent} size="size7" />}
      openLabel={<Trans id="xJVrVC" /* Open agent selection menu */ />}
      placeholder={i18n._(
        allAgents.length === 0
          ? { id: "s97dY9" /* There are no agents to select */ }
          : { id: "-7s4fw" /* Search agents */ },
      )}
      renderEmptyNote={(query) => (
        <SearchEmptyNote textSize="base" textSizeSm={size === "small" ? "sm" : undefined}>
          <Trans id="28GBZq" /* Nothing found for "{query}" */ values={{ query }} />
        </SearchEmptyNote>
      )}
      disabled={disabled}
      size={size}
      fieldProps={{ pe: "2", italic: isNoAgent(selectedAgent) }}
      listProps={{ layer: "20", maxHeight: "300px" }}
      optionProps={{ group: true }}
      getTitleProps={(agent) => ({ italic: isNoAgent(agent) })}
    />
  );
}
