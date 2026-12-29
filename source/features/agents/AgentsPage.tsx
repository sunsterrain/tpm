import { Box } from "../../shared/ui/Box.tsx";
import { useState } from "react";
import { AgentLibrary } from "./AgentLibrary.tsx";
import type { Agent } from "../../shared/types";

new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

interface AgentsProps {
  onCharacterSelected?: (agent: Agent) => void;
  systemCharacters?: Agent[];
  onShare?: any;
}

function Agents({ onCharacterSelected, systemCharacters, onShare }: AgentsProps) {
  const [showAddCharacter, setShowAddCharacter] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState<any>(null);
  return (
    <Box overflow="auto" h="calc(100svh-var(--workspace-height))" hSm="100svh">
      <AgentLibrary
        onCharacterSelected={onCharacterSelected}
        systemCharacters={systemCharacters}
        onShare={onShare}
        showAddCharacter={showAddCharacter}
        setShowAddCharacter={setShowAddCharacter}
        editingCharacter={editingCharacter}
        setEditingCharacter={setEditingCharacter}
      />
    </Box>
  );
}

export const AgentsApi = {
  default: Agents,
};
