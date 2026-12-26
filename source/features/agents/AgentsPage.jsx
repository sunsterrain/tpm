import { Box } from "../../shared/ui/Box.jsx";
import { useState } from "react";
import { AgentLibrary } from "./AgentLibrary.jsx";

new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

function Agents({ onCharacterSelected, systemCharacters, onShare }) {
  const [showAddCharacter, setShowAddCharacter] = useState(false);
  const [editingCharacter, setEditingCharacter] = useState(null);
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
