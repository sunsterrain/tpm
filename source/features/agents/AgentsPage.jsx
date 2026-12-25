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
    <div className="h-[calc(100svh-var(--workspace-height))] sm:h-[100svh] overflow-auto">
      <AgentLibrary
        onCharacterSelected={onCharacterSelected}
        systemCharacters={systemCharacters}
        onShare={onShare}
        showAddCharacter={showAddCharacter}
        setShowAddCharacter={setShowAddCharacter}
        editingCharacter={editingCharacter}
        setEditingCharacter={setEditingCharacter}
      />
    </div>
  );
}

export const AgentsApi = {
  default: Agents,
};
